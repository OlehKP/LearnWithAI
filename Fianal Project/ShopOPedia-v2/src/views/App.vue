<script setup>
import { RouterView } from "vue-router";
import { APP_ROUTE_NAMES } from "../constants/routeNames.js";
</script>

<template>
  <h1>ShopOPedia</h1>
  <router-link :to="{ name: APP_ROUTE_NAMES.PRODUCT_LIST }"
    >Go to Products</router-link
  >

  <router-link :to="{ name: APP_ROUTE_NAMES.SIGN_IN }">Sign In</router-link
  ><br />
  <router-link :to="{ name: APP_ROUTE_NAMES.SIGN_UP }">Sign Up</router-link
  ><br />
  <router-link :to="{ name: APP_ROUTE_NAMES.CONTACT_US }"
    >Contact Us</router-link
  ><br />
  <router-link :to="{ name: APP_ROUTE_NAMES.ACCESS_DENIED }"
    >Access Denied</router-link
  ><br />
  <router-link :to="{ name: APP_ROUTE_NAMES.NOT_FOUND }">Not Found</router-link
  ><br />
  <router-link :to="{ name: APP_ROUTE_NAMES.PRODUCT_CREATE }"
    >Create Product</router-link
  ><br />
  <router-link :to="{ name: APP_ROUTE_NAMES.HOME }">Home</router-link><br />

  <router-view />
</template>

<style scoped></style>
