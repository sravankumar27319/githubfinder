import { useEffect, useState } from "react";

// Sub-component for the profile card card layout
 export default function UserCard({ user }) {
  const {
    avatar_url,
    followers,
    following,
    public_repos,
    name,
    login,
    created_at,
  } = user;

  const createdDate = new Date(created_at);

  return (
    <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex flex-col items-center text-center animate-fadeIn">
      {/* Avatar Image */}
      <div className="mb-4">
        <img 
          src={avatar_url} 
          className="w-24 h-24 rounded-full border-4 border-gray-50 shadow-inner object-cover" 
          alt={`${login}'s avatar`} 
        />
      </div>

      {/* Name and GitHub Link */}
      <div className="mb-6">
        <a 
          href={`https://github.com/${login}`}
          target="_blank"
          rel="noreferrer"
          className="text-2xl font-bold  bg-linear-to-r from-pink-500 via-yellow-500 to-red-500  bg-clip-text text-transparent hover:underline transition-colors block"
        >
          {name || login}
        </a>
        <p className="text-sm text-gray-400 mt-1">
          User joined on{" "}
          <span className="font-medium text-black">
            {`${createdDate.getDate()} ${createdDate.toLocaleString("en-us", {
              month: "short",
            })} ${createdDate.getFullYear()}`}
          </span>
        </p>
      </div>

      {/* Repository & Follower Statistics Row */}
      <div className="grid grid-cols-3 gap-3 w-full bg-gray-50 border border-gray-100 rounded-xl p-4">
        <div className="flex flex-col items-center">
          <span className="text-xs font-semibold uppercase  text-gray-400 mb-1">Repos</span>
          <span className="text-lg font-bold text-gray-800">{public_repos}</span>
        </div>
        <div className="flex flex-col items-center border-x border-gray-200">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Followers</span>
          <span className="text-lg font-bold text-gray-800">{followers}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Following</span>
          <span className="text-lg font-bold text-gray-800">{following}</span>
        </div>
      </div>
    </div>
  );
}