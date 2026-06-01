import { Outlet } from 'react-router';
import { BottomNav } from '@/app/components/BottomNav';

export function Root() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100 flex justify-center">
      <div className="w-full max-w-[390px] min-h-screen relative flex flex-col">
        <main className="flex-1 pb-20 overflow-y-auto">
          <Outlet />
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
