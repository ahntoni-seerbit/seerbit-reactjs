import React, { ReactNode } from "react";
import useSeerbitPayment from "./useSeerbit";
import { seerbitPayTypes, responseType, DynamicSplitRule } from "helpers";
import { JSX } from "react";

interface ButtonTypes extends seerbitPayTypes {
  callback?: (response: responseType, closeModal: () => void) => void;
  close?: () => void;
  text?: string;
  className?: string;
  children?: ReactNode;
  dynamicSplit?: DynamicSplitRule[]; 
}

const SeerbitButton = ({
  callback,
  close,
  text,
  className,
  children,
  dynamicSplit,
  ...res
}: ButtonTypes): JSX.Element => {
  // Include dynamicSplit in the payment options
  const paymentOptions = dynamicSplit ? { ...res, dynamicSplit } : res;

  const initializePayment = useSeerbitPayment(paymentOptions, callback, close);

  return (
    <button onClick={initializePayment} className={className}>
      {text || children}
    </button>
  );
};

export default SeerbitButton;
