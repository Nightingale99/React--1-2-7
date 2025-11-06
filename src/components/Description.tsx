import defaultUserPhoto from "../assets/photo-default.svg";
import { userProfile } from "../data/userProfile.const";

export default function Description() {
  return (
    <div className="description">
      <img
        className={
          typeof userProfile.protoUrl !== "string" ? "photo--default" : "photo"
        }
        src={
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
