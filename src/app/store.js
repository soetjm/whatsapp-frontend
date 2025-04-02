import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import createFilter from "redux-persist-transform-filter";
import storage from "redux-persist/lib/storage";

// Import slices
import userSlice from "../features/userSlice";
import chatSlice from "../features/chatSlice";

// Function to create a saveUserOnlyFilter
const createSaveUserFilter = () => createFilter("user", ["user"]);

// Configuration for Redux Persist
const createPersistConfig = () => ({
  key: "user",
  storage,
  whitelist: ["user"],
  transforms: [createSaveUserFilter()],
});

// Root reducer combining all slices
const createRootReducer = () => combineReducers({
  user: userSlice,
  chat: chatSlice,
});

// Main Store Configuration
const configureAppStore = () => {
  const persistConfig = createPersistConfig();
  const rootReducer = createRootReducer();

  const persistedReducer = persistReducer(persistConfig, rootReducer);

  return configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) => 
      getDefaultMiddleware({ serializableCheck: false }),
    devTools: true,
  });
};

// Create and export store and persistor
export const store = configureAppStore();
export const persistor = persistStore(store);

