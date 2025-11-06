import type { UserProfile } from "../types/UserProfile";

export const userProfile: UserProfile = {
  userName: "Дэн",
  protoUrl: null,
  userDescription: "Любитель React и фронтенд разработки",
  openForWork: true,
  contactInfo: {
    email: "abramov@example.com",
    phone: "+1234567890",
  },
  location: {
    city: "Москва",
    country: "Россия",
    address: "Большая полянка 44",
  },
  interests: ["программирование", "путешествия", "фотография"],
};
