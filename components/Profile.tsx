import React from 'react';
import { User } from 'firebase/auth';
import { UserCircle, Mail, LogOut, Calendar } from 'lucide-react';

interface ProfileProps {
  user: User | null;
  onLogout: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, onLogout }) => {
  if (!user) {
    return (
        <div className="text-center py-10">
            <p className="text-gray-400">Loading user profile...</p>
        </div>
    );
  }

  const creationDate = user.metadata.creationTime 
    ? new Date(user.metadata.creationTime).toLocaleDateString(undefined, {
        year: 'numeric', month: 'long', day: 'numeric'
      })
    : 'N/A';

  return (
    <section aria-labelledby="profile-heading">
      <h2 id="profile-heading" className="text-2xl font-bold text-cyan-300 mb-6 text-center">
        My Profile
      </h2>
      <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 shadow-2xl max-w-lg mx-auto">
        <div className="flex flex-col items-center space-y-6">
          <UserCircle className="w-28 h-28 text-cyan-400/80" strokeWidth={1.5}/>
          
          <div className="w-full space-y-4 text-center">
            <div className="flex items-center justify-center gap-3 text-lg text-gray-200 bg-gray-900/50 p-3 rounded-lg">
                <Mail size={20} className="text-gray-400"/>
                <span className="font-medium">{user.email}</span>
            </div>
             <div className="flex items-center justify-center gap-3 text-lg text-gray-200 bg-gray-900/50 p-3 rounded-lg">
                <Calendar size={20} className="text-gray-400"/>
                <span className="text-base text-gray-300">Joined on: {creationDate}</span>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="mt-6 w-full max-w-sm flex items-center justify-center gap-2 bg-red-600/80 hover:bg-red-600 text-base text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-red-500"
            aria-label="Logout"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </section>
  );
};
