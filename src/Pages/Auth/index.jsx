
import { useState } from "react";

import FirstStep from "./FirstStep";
import ForgetPass from "./ForgetPass";
import LoginPass from "./LoginPass";
import LoginOtp from "./LoginOtp";

export default function Auth() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [pageType, setPageType] = useState("first");

  return (
    <>
      {pageType === "first" && (
        <FirstStep
          phoneNumber={phoneNumber}
          changePhoneNumber={setPhoneNumber}
          changePage={setPageType}
        />
      )}

      {pageType === "forget" && (
        <ForgetPass
          changePhoneNumber={setPhoneNumber}
          changePage={setPageType}
        />
      )}

      {pageType === "password" && (
        <LoginPass
          phoneNumber={phoneNumber}
          changePage={setPageType}
        />
      )}

      {pageType === "otp" && (
        <LoginOtp
          phoneNumber={phoneNumber}
          changePage={setPageType}
        />
      )}
    </>
  );
}
