// app/components/MainFooter.tsx

import LowerFooter from "./LowerFooter";
import UpperFooter from "./UpperFooter";


export default function MainFooter() {

    return (
        <div className ="bg-background-muted w-full">
            {/* Upper Footer */}
            <UpperFooter />
            <LowerFooter />
        </div>
    )
}