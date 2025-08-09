import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'
import { type eventDetail, type eventOverview } from '../interfaces/event.ts'

export const useEventStore = defineStore('event', () => {

  const events = ref<eventOverview[]>([])
  const currentEvents = ref<eventDetail[]>([])

  const fetchEvents = async (): Promise<boolean> => {
    if (events.value.length === 0) {
      try {
        const res = await fetch('http://192.168.31.2:8000/api/library/')
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`)
        const data = await res.json()
        events.value = data as eventOverview[]
        return true
      } catch (error) {
        console.error('Failed to fetch events:', error)
        return false
      }
    }
    return true
  }

  const fetchEvent = async (id: number): Promise<boolean> => {
    const eventToAdd = currentEvents.value.find(event => event.id === id);
    if (!eventToAdd) {
      try {
        const res = await fetch(`http://192.168.31.2:8000/api/event/${id}`)
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`)
        const data = await res.json()
        currentEvents.value = [...currentEvents.value, data[0] as eventDetail]
        return true
      } catch (error) {
        console.error('Failed to fetch events:', error)
        return false
      }
    }
    return true
  }

  const clearCurrentEvents = () => {
    currentEvents.value = []
  }

  return {
    events,
    currentEvents,
    fetchEvents,
    fetchEvent,
    clearCurrentEvents
  }
})