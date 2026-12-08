"use client";

import React from "react";
import { AppProgressProvider as ProgressProvider } from "@bprogress/next";
import SmoothScroller from "./SmoothScroller";
import { Toaster } from "@/components/ui/sonner";

const CustomRootProvider = ({ children }) => {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <ProgressProvider
        height="3px"
        color="#1DB954"
        options={{ showSpinner: false }}
        shallowRouting
      >
        <SmoothScroller>{children}</SmoothScroller>
        <Toaster theme="dark" position="bottom-right" />
      </ProgressProvider>
    </div>
  );
};

export default CustomRootProvider;
