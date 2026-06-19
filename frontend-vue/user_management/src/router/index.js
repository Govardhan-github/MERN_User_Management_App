import { createRouter, createWebHistory } from 'vue-router'


const routes = [
    {
        path: '/',
        name: 'Home',
        component: () => import('../views/Home.vue')
    },
    {
        path: '/login/:role',
        name: 'Login',
        component: () => import('../views/Authentication/Login.vue')
    },
    {
        path: '/register',
        name: 'Register',
        component: () => import('../components/Register.vue')
    },
    {
        path: '/dashboard',
        component: () => import('../components/Layout.vue'),
        children: [
            {
                path: '',
                name: 'DashboardHome',
                component: () => import('../views/Dashboard/Dashboard.vue')
            },
            {
                path: 'employees',
                name: 'Employees',
                component: () => import('../views/Employees/EmployeeList.vue'),
                children: [
                    {
                        path: '/addemployee',
                        name: 'AddEmployee',
                        component: () => import('../views/Employees/AddEmployee.vue')
                    },
                ]

            }

        ]

    }

]


const router = createRouter({
    history: createWebHistory(),
    routes
})
export default router;