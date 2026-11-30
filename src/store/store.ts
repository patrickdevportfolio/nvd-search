import { configureStore } from '@reduxjs/toolkit'
import { nvdApi } from '../api/nvdApi'

export function createStore() {
  return configureStore({
    reducer: {
      [nvdApi.reducerPath]: nvdApi.reducer,
    },
    middleware: (getDefault) => getDefault().concat(nvdApi.middleware),
  })
}
