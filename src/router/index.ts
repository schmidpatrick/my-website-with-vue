import { createRouter, createWebHistory } from "vue-router";
import HomePage from "@/pages/HomePage.vue";
import MobilityAppPage from "@/pages/projects/MobilityAppPage.vue";
import KombpoPage from "@/pages/projects/KombpoPage.vue";
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: HomePage,
    meta: {
      title: "Patrick Schmid — UX/UI Designer and Frontend Developer",
      description: "I'm a product engineer bridging code, design and business.",
    },
  },
  {
    path: "/projects/mobility-app",
    name: "Mobility app",
    component: MobilityAppPage,
    meta: {
      title: "Public transport app concept redesign — Patrick Schmid",
      description:
        "Rethinking the information hierarchy of a public transport app.",
    },
  },
  {
    path: "/projects/kombpo",
    name: "kombpo",
    component: KombpoPage,
    meta: {
      title: "Kom[bp]o — a new way to create sound together — Patrick Schmid",
      description:
        "Kom[bp]o is an interactive sound installation in which up to twelve participants create a musical environment in constant change.",
    },
  },
  {
    path: "/privacy-policy",
    name: "Privacy",
    component: PrivacyPolicyPage,
    meta: { title: "Privacy policy — Patrick Schmid" },
  },
  { path: "/:pathMatch(.*)*", component: HomePage }, // TODO: add not found page
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }

    return { top: 0 };
  },
});

// NOTE: Client side meta updates. Consider prerendering for later.
router.afterEach((to) => {
  document.title =
    (to.meta.title as string) ||
    "Patrick Schmid — UX/UI Designer and Frontend Developer";

  const description =
    (to.meta.description as string) ||
    "I'm a product engineer bridging code, design and business.";

  let metaDescription = document.querySelector("meta[name='description']");

  if (!metaDescription) {
    metaDescription = document.createElement("meta");
    metaDescription.setAttribute("name", "description");
    document.head.appendChild(metaDescription);
  }

  metaDescription.setAttribute("content", description);
});
