import { createWebHistory,createRouter } from "vue-router";
import Homepage from "@/views/Homepage.vue";
import PageNotFound from "@/views/PageNotFound.vue";
import Aboutpage from "@/views/Aboutpage.vue";
import Projectpage from "@/views/Projectpage.vue";
import Projectdetials from "@/views/Projectdetials.vue"
const routes = [
    {
        name: "homepage",
        path:'/',
        component: Homepage
    },
    {
        name:'not-found',
        path:'/:pathMatch(.*)*',
        component: PageNotFound

    },
    {
        name: "aboutpage",
        path: "/about",
        component: Aboutpage
    },
    {
        name: "projectpage",
        path: "/project",
        component: Projectpage
    },
    {
        name: 'projectdetials',
        path: '/project/:id',
        component: Projectdetials
    }
]
export const router = createRouter({
    history: createWebHistory(),
    routes
})
