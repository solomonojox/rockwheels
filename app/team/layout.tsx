import { Metadata } from "next"

type Props = {
    children: React.ReactNode,
}

export const metadata: Metadata = {
    title: {
        template: "%s | Rockwheels",
        default: "Rockwheels Team"
    },
    description: 'Offical team members of Rockwheels'
}

export default function layout({ children }: Props) {
    return <>{children}</>
}