import blackLockup from "@/assets/lostly-lockup-black.png.asset.json";
import offwhiteLockup from "@/assets/lostly-lockup-offwhite.png.asset.json";

export const LostlyLockup = ({ className = "" }: { className?: string }) => (
  <span className={`lostly-lockup ${className}`}>
    <img className="lostly-lockup-light" src={blackLockup.url} alt="Lostly" width="1920" height="605" />
    <img className="lostly-lockup-dark" src={offwhiteLockup.url} alt="" aria-hidden="true" width="1920" height="605" />
  </span>
);
