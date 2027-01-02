import { create } from 'zustand'
import { SelectEvent } from '../types/events.types'

type Store = {
  event: SelectEvent | null
  setEvent: (event: SelectEvent | null) => void
  open: boolean
  setOpen: (open: boolean) => void
}

export const useEventStore = create<Store>((set) => ({
  event: null,
  setEvent: (event) => {
    set({event})
  },
  open: false,
  setOpen: (open) => {
    set({open})
  }
}))