"use client";
import { useParams } from "next/navigation";
import React from "react";
import ReusablePriorityPage from "../reusablePriorityPage";

const page = () => {
  const { priority } = useParams();
  return (
    <div>
      <ReusablePriorityPage priority={priority as any} />
    </div>
  );
};

export default page;
