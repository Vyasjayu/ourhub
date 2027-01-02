"use client";

import { useEffect } from "react";
import { App } from "@capacitor/app";

export default function AndroidBackButton() {
  useEffect(() => {
    let listener: { remove: () => Promise<void> } | undefined;

    const setupBackButton = async () => {
      listener = await App.addListener("backButton", ({ canGoBack }) => {
        if (canGoBack) {
          window.history.back();
        } else {
          App.exitApp();
        }
      });
    };

    setupBackButton();

    return () => {
      listener?.remove();
    };
  }, []);

  return null;
}