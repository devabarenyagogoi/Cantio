import { SignedOut, UserButton } from "@clerk/clerk-react";
import { LayoutDashboardIcon } from "lucide-react";
import { Link } from "react-router-dom";
import SignInOAuthButtons from "./SignInOAuthButtons";
import { useAuthStore } from "@/stores/useAuthStore";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";
import SearchBar from "./SearchBar.tsx";

const Topbar = () => {
	const { isAdmin } = useAuthStore();
	console.log({ isAdmin });

	return (
    <div className="flex items-center justify-between p-4 sticky top-0 bg-zinc-900/75 backdrop-blur-md z-10 gap-2">
        
        <div className="flex gap-2 items-center flex-shrink-0">
            <img src='/cantio.png' className='size-8' alt='Cantio logo' />
            Cantio
        </div>

        <div className="flex gap-2 justify-center min-w-0 px-2 ">
            <SearchBar />
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
            {isAdmin && (
                <Link to={"/admin"} className={cn(buttonVariants({ variant: "outline" }))}>
                    <LayoutDashboardIcon className='size-4 mr-2' />
                    Admin Dashboard
                </Link>
            )}
            <SignedOut>
                <SignInOAuthButtons />
            </SignedOut>
            <UserButton />
        </div>
    </div>
);
};
export default Topbar;
