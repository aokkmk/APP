import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';
import { getCityById } from '@/src/data/cities';
import { exportTripJournal } from '@/src/lib/journal';
import { detectNearestCity } from '@/src/lib/location';
import { readPersistedState, persistState } from '@/src/lib/storage';
import { generateTasksForCity } from '@/src/lib/taskEngine';
import { createId, getRewardBadgesForTrip } from '@/src/lib/utils';
import { AppState, Difficulty, Plan, Task, Trip } from '@/src/types/driftlog';

type CompleteTaskPayload = { note: string; photoUri: string };

type DriftLogContextValue = {
  state: AppState;
  activeTrip?: Trip;
  currentTripCityName?: string;
  allEarnedBadgeIds: string[];
  setPlan: (plan: Plan) => Promise<void>;
  setCurrentCity: (cityId: string) => Promise<void>;
  detectCurrentCity: () => Promise<void>;
  startTrip: (cityId: string, difficulty: Difficulty) => Promise<string | null>;
  completeTask: (tripId: string, taskId: string, payload: CompleteTaskPayload) => Promise<void>;
  finishTrip: (tripId: string) => Promise<void>;
  exportTrip: (tripId: string) => Promise<{ uri: string; shared: boolean } | null>;
};

const initialState: AppState = {
  plan: 'free',
  currentCityId: undefined,
  activeTripId: undefined,
  trips: [],
  exportCount: 0,
  hasHydrated: false
};

const DriftLogContext = createContext<DriftLogContextValue | null>(null);

export const DriftLogProvider = ({ children }: PropsWithChildren) => {
  const [state, setState] = useState<AppState>(initialState);

  useEffect(() => {
    readPersistedState().then((saved) => {
      if (saved) {
        setState({ ...saved, hasHydrated: true });
      } else {
        setState((prev) => ({ ...prev, hasHydrated: true }));
      }
    });
  }, []);

  useEffect(() => {
    if (!state.hasHydrated) return;
    persistState(state);
  }, [state]);

  const activeTrip = useMemo(
    () => state.trips.find((trip) => trip.id === state.activeTripId && trip.status === 'active'),
    [state.activeTripId, state.trips]
  );

  const currentTripCityName = useMemo(() => getCityById(activeTrip?.cityId)?.name, [activeTrip?.cityId]);

  const allEarnedBadgeIds = useMemo(() => {
    const set = new Set<string>();
    state.trips.forEach((trip) => trip.badgeIds.forEach((id) => set.add(id)));
    return [...set];
  }, [state.trips]);

  const setPlan = async (plan: Plan) => {
    setState((prev) => ({ ...prev, plan }));
  };

  const setCurrentCity = async (cityId: string) => {
    setState((prev) => ({ ...prev, currentCityId: cityId }));
  };

  const detectCurrentCity = async () => {
    const city = await detectNearestCity();
    if (!city) return;
    setState((prev) => ({ ...prev, currentCityId: city.id }));
  };

  const startTrip = async (cityId: string, difficulty: Difficulty) => {
    const city = getCityById(cityId);
    if (!city) return null;

    const tripId = createId('trip');
    const tasks = generateTasksForCity(city, difficulty, state.plan);
    const trip: Trip = {
      id: tripId,
      cityId,
      difficulty,
      planAtCreation: state.plan,
      status: 'active',
      startedAt: new Date().toISOString(),
      tasks,
      unlockedSpotIds: [],
      badgeIds: []
    };

    setState((prev) => ({
      ...prev,
      currentCityId: cityId,
      activeTripId: trip.id,
      trips: [trip, ...prev.trips]
    }));

    return trip.id;
  };

  const completeTask = async (tripId: string, taskId: string, payload: CompleteTaskPayload) => {
    setState((prev) => {
      const trips = prev.trips.map((trip) => {
        if (trip.id !== tripId) return trip;

        const tasks = trip.tasks.map((task) => {
          if (task.id !== taskId) return task;
          return {
            ...task,
            status: 'completed' as const,
            completedAt: new Date().toISOString(),
            note: payload.note,
            photoUri: payload.photoUri
          };
        });

        const targetTask = tasks.find((task) => task.id === taskId) as Task;
        const unlockedSpotIds = trip.unlockedSpotIds.includes(targetTask.hiddenSpotId)
          ? trip.unlockedSpotIds
          : [...trip.unlockedSpotIds, targetTask.hiddenSpotId];

        const nextTrip = { ...trip, tasks, unlockedSpotIds };
        return { ...nextTrip, badgeIds: getRewardBadgesForTrip(nextTrip) };
      });

      return { ...prev, trips };
    });
  };

  const finishTrip = async (tripId: string) => {
    setState((prev) => ({
      ...prev,
      activeTripId: prev.activeTripId === tripId ? undefined : prev.activeTripId,
      trips: prev.trips.map((trip) =>
        trip.id === tripId ? { ...trip, status: 'completed', endedAt: trip.endedAt ?? new Date().toISOString() } : trip
      )
    }));
  };

  const exportTrip = async (tripId: string) => {
    const trip = state.trips.find((item) => item.id === tripId);
    if (!trip) return null;
    const city = getCityById(trip.cityId);
    if (!city) return null;

    const result = await exportTripJournal(trip, city);

    setState((prev) => {
      const trips = prev.trips.map((item) =>
        item.id === tripId
          ? {
              ...item,
              badgeIds: [...new Set([...item.badgeIds, 'share_ready'])],
              endedAt: item.endedAt ?? new Date().toISOString(),
              status: 'completed' as const,
              coverPhotoUri: item.coverPhotoUri ?? item.tasks.find((task) => task.photoUri)?.photoUri
            }
          : item
      );
      return {
        ...prev,
        exportCount: prev.exportCount + 1,
        trips,
        activeTripId: prev.activeTripId === tripId ? undefined : prev.activeTripId
      };
    });

    return result;
  };

  return (
    <DriftLogContext.Provider
      value={{
        state,
        activeTrip,
        currentTripCityName,
        allEarnedBadgeIds,
        setPlan,
        setCurrentCity,
        detectCurrentCity,
        startTrip,
        completeTask,
        finishTrip,
        exportTrip
      }}
    >
      {children}
    </DriftLogContext.Provider>
  );
};

export const useDriftLog = () => {
  const context = useContext(DriftLogContext);
  if (!context) {
    throw new Error('useDriftLog must be used inside DriftLogProvider');
  }
  return context;
};
