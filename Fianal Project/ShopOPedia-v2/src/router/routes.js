import { createRouter, createWebHistory } from "vue-router";
import { APP_ROUTE_NAMES } from "../constants/routeNames.js";
import Home from "../views/Home/Home.vue";
import SignIn from "../views/auth/SignIn.vue";
import SignUp from "../views/auth/SignUp.vue";
import AccessDenied from "../views/auth/AccessDenied.vue";
import ContactUs from "../views/Home/ContactUs.vue";
import NotFound from "../views/Home/NotFound.vue";
import ProductCreate from "../views/Product/ProductCreate.vue";
import ProductList from "../views/Product/ProductList.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: APP_ROUTE_NAMES.HOME,
      component: Home,
    },

    {
      path: "/sign-in",
      name: APP_ROUTE_NAMES.SIGN_IN,
      component: SignIn,
    },

    {
      path: "/sign-up",
      name: APP_ROUTE_NAMES.SIGN_UP,
      component: SignUp,
    },

    {
      path: "/access-denied",
      name: APP_ROUTE_NAMES.ACCESS_DENIED,
      component: AccessDenied,
    },

    {
      path: "/contact-us",
      name: APP_ROUTE_NAMES.CONTACT_US,
      component: ContactUs,
    },

    {
      path: "/:pathMatch(.*)*",
      name: APP_ROUTE_NAMES.NOT_FOUND,
      component: NotFound,
    },

    {
      path: "/product-create",
      name: APP_ROUTE_NAMES.PRODUCT_CREATE,
      component: ProductCreate,
    },
    {
      path: "/product-list",
      name: APP_ROUTE_NAMES.PRODUCT_LIST,
      component: ProductList,
    },
  ],
});

export default router;
