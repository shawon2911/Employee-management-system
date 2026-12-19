import {create} from "zustand";
import {persist} from "zustand/middleware";
import {fetchAndSyncEmployees} from "@/lib/employees";

export const useEmployeeStore = create(
    persist(
        (set, get) => ({
            employees: [],
            isLoading: false,
            error: null,
            hasHydrated: false,
            setHasHydrated: (value) => set({ hasHydrated: value }),
            syncEmployess: async({forceRefresh = false} = {}) => {
                if(!forceRefresh && get().employees.length > 0) {
                    return;
                }
                set({isLoading: true, error: null});
                try {
                    const data = await fetchAndSyncEmployees({forceRefresh});
                    set({employees: Array.isArray(data) ? data : [],
                    isLoading: false,
                    })
                }catch (err){
                    set({error: err?.message || err,
                    isLoading: false,
                    });

                }
            },
            addEmployee: (newEmployee) =>
                set((state) => ({
                    employees: [newEmployee, ...state.employees],
                })),
            updateEmployee: (id, updatedFields) =>
                set((state) => ({
                    employees: state.employees.map((emp) =>
                        String(emp.id) === String(id) ? { ...emp, ...updatedFields } : emp
                    ),
                })),
            deleteEmployee: (id) =>
                set((state) => ({
                    employees: state.employees.filter(
                        (emp) => String(emp.id) !== String(id)
                    ),
                })),
        }),

        {
            // localStorage key name
            name: "ems_employees_store",

            partialize: (state) => ({
                employees: state.employees,
            }),

            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true);
            },
        }
    )
)