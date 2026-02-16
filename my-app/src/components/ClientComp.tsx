"use client";
import React from "react";
import { PostType } from "@/constants/types";

interface ClientCompProps {
  post: PostType;
}
const ClientComp: React.FC<ClientCompProps> = ({ post }) => {
  return (
    <div>
      <p>{post.body}</p>
    </div>
  );
};

export default ClientComp;
