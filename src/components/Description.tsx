import defaultUserPhoto from "../assets/photo-default.svg";
import { userProfile } from "../data/userProfile.const";

// получать userProfile в виде пропсов а не из константы
export default function Description() {
  return (
    <div className="description">
      <img
        className={
          // убрать typeof
          typeof userProfile.protoUrl !== "string" ? "photo--default" : "photo"
        }
        src={
          // тоже убрать typeof
          typeof userProfile.protoUrl !== "string"
            ? defaultUserPhoto
            : userProfile.protoUrl
        }
      />
      <h4>{userProfile.userName}</h4>
      <p>{userProfile.userDescription}</p>
      {userProfile.openForWork && <p>В поиске работы</p>}
    </div>
  );
}
