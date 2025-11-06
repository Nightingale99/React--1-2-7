import type { Section } from "../types/Section";
import { userProfile } from "./userProfile.const";
import { fieldLabels } from "./fieldLabels.const";

export const sections: Section[] = [
  {
    title: "Контактная информация",
    content: (
      <>
        <span>{userProfile.contactInfo.email}</span>
        {userProfile.contactInfo.phone && (
          <span>{userProfile.contactInfo.phone}</span>
        )}
      </>
    ),
  },
  {
    title: "Местоположение",
    content: (
      <>
        {/* убрать проверку в content и вынести на уровень рендера card (isHidden) */}
        {userProfile.location && (
          <>
            {/*вместо fieldLabels писать текст напрямую*/}
            <span>{fieldLabels[0] + userProfile.location.country}</span>
            <span>{fieldLabels[1] + userProfile.location.city}</span>
            {userProfile.location.address && (
              <span>{fieldLabels[2] + userProfile.location.address}</span>
            )}
          </>
        )}
      </>
    ),
  },
  {
    title: "Интересы",
    content: (
      <>
        {/* убрать проверку в content и вынести на уровень рендера card (isHidden) */}
        {userProfile.interests && userProfile.interests.length > 0 && (
          <ul>
            {userProfile.interests?.map((el) => (
              <li key={el}>{el}</li>
            ))}
          </ul>
        )}
      </>
    ),
  },
];
