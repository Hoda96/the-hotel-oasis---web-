import { auth } from "../_libs/auth";
import { getBookedDatesByCabinId, getSettings } from "../_libs/data-service";
import { Cabin } from "../types";
import DateSelector from "./DateSelector";
import LoginMessage from "./LoginMessage";
import ReservationForm from "./ReservationForm";

export default async function Reservation({ cabin }: { cabin: Cabin }) {
    const session = await auth();
    const [settings, bookedDates] = await Promise.all([
        await getSettings(),
        await getBookedDatesByCabinId(cabin.id),
    ]);
    return (
        <div className="grid grid-cols-2 border-primary-800 min-h-[400px]">
            <DateSelector
                settings={settings}
                bookedDates={bookedDates}
                cabin={cabin}
            />
            {session?.user ? (
                <ReservationForm cabin={cabin} key={cabin.name} user={session.user} />
            ) : (
                <LoginMessage />
            )}
        </div>
    );
}
