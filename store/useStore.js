import { create } from 'zustand';

const useStore = create((set) => ({
    // Search state
    searchQuery: '',
    searchDestination: '',
    searchDate: '',
    searchTravelers: 1,
    setSearchQuery: (query) => set({ searchQuery: query }),
    setSearchDestination: (destination) => set({ searchDestination: destination }),
    setSearchDate: (date) => set({ searchDate: date }),
    setSearchTravelers: (travelers) => set({ searchTravelers: travelers }),

    // UI state
    isMobileMenuOpen: false,
    toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
    closeMobileMenu: () => set({ isMobileMenuOpen: false }),

    // Contact form state
    contactForm: {
        nom: '',
        email: '',
        telephone: '',
        message: '',
    },
    setContactField: (field, value) =>
        set((state) => ({
            contactForm: { ...state.contactForm, [field]: value },
        })),
    resetContactForm: () =>
        set({
            contactForm: { nom: '', email: '', telephone: '', message: '' },
        }),

    // Active filter for activities
    activeFilter: 'Tous',
    setActiveFilter: (filter) => set({ activeFilter: filter }),
}));

export default useStore;
