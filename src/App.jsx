import { useState,useEffect } from "react";
import UserCard from './UserCard';
export default function GithubProfileFinder() {
  const [userName, setUserName] = useState("sangammukherjee");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchGithubUserData() {
    if (!userName.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const res = await fetch(`https://api.github.com/users/${userName}`);
      const data = await res.json();
      
      if (res.ok) {
        setUserData(data);
        setUserName(''); // Clear input box after searching
      } else {
        setError(data.message || "User not found");
        setUserData(null);
      }
    } catch (err) {
      setError("Failed to fetch data. Check your network.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit() {
    fetchGithubUserData();
  }

  // Trigger search if user hits 'Enter' inside the text input
  function handleKeyDown(event) {
    if (event.key === "Enter") {
      handleSubmit();
    }
  }

  useEffect(() => {
    fetchGithubUserData();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-r from-emerald-400 to-cyan-400 flex flex-col items-center  pt-16 p-4 w-full text-gray-800">
      
      {/* Search Input Box Card */}
      <div className="w-full max-w-md flex gap-2 mb-6">
        <input
          name="search-by-username"
          type="text"
          placeholder="Search Github Username..."
          value={userName}
          onChange={(event) => setUserName(event.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white transition-all"
        />
        <button 
          onClick={handleSubmit}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium rounded-xl shadow-sm transition-colors text-sm"
        >
          Search
        </button>
      </div>

      {/* Dynamic Content Area: Loading vs Error vs Data Card */}
      {loading ? (
        <div className="flex flex-col items-center justify-center mt-12 space-y-3">
          {/* Subtle spinning circular loader ring */}
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <h1 className="text-gray-500 font-medium text-sm">Loading profile data...</h1>
        </div>
      ) : error ? (
        <div className="w-full max-w-md p-4 bg-red-50 border border-red-200 text-red-600 text-sm font-medium rounded-xl text-center">
          ❌ {error === "Not Found" ? "User profile does not exist!" : error}
        </div>
      ) : (
        userData && <UserCard user={userData} />
      )}

    </div>
  );
}