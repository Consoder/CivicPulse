/**
 * Global Zustand store.
 * Split into slices: auth, issues, ui, environment.
 * Keep derived state in components via selectors â€” don't overload the store.
 */

import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'

const useStore = create(
  subscribeWithSelector((set, get) => ({
    // â”€â”€ Environment (Spatial Context) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    activeCity: 'jaipur', // Seed reports are located in Jaipur.
    setActiveCity: (city) => set({ activeCity: city }),

    // â”€â”€ Auth â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    firebaseUser: null,    // Firebase Auth user object
    profile: null,         // Firestore user profile (points, badge etc.)
    authLoading: true,

    setFirebaseUser: (user) => set({ firebaseUser: user }),
    setProfile: (profile)   => set({ profile }),
    setAuthLoading: (v)     => set({ authLoading: v }),

    // â”€â”€ Issues â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    issues: [],            // Realtime list from Firestore
    issuesLoading: true,
    selectedIssueId: null, // Map pin / drawer

    setIssues:         (issues)  => set({ issues, issuesLoading: false }),
    setIssuesLoading:  (v)       => set({ issuesLoading: v }),
    setSelectedIssueId: (id)     => set({ selectedIssueId: id }),

    // â”€â”€ Filters â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    filterCategory: null,
    filterStatus:   null,

    setFilterCategory: (v) => set({ filterCategory: v }),
    setFilterStatus:   (v) => set({ filterStatus: v }),

    get filteredIssues() {
      const { issues, filterCategory, filterStatus } = get()
      return issues.filter((i) => {
        if (filterCategory && i.category !== filterCategory) return false
        if (filterStatus   && i.status   !== filterStatus)   return false
        return true
      })
    },

    // â”€â”€ Mayor briefing â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    mayorBriefing: null,
    mayorBriefingLoading: false,

    setMayorBriefing: (b) => set({ mayorBriefing: b }),
    setMayorBriefingLoading: (v) => set({ mayorBriefingLoading: v }),

    // â”€â”€ UI â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    reportModalOpen: false,
    toast: null,           // { message, type: 'success' | 'error' | 'info' }

    openReportModal:  () => set({ reportModalOpen: true }),
    closeReportModal: () => set({ reportModalOpen: false }),

    showToast: (message, type = 'info') => {
      set({ toast: { message, type } })
      setTimeout(() => set({ toast: null }), 4000)
    },
    clearToast: () => set({ toast: null }),
  }))
)

export default useStore
