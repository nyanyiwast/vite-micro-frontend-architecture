import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function NotificationAlert({title, description, variant}) {
    return (
        // variant="default | destructive"
    <Alert variant={variant}>
        <AlertTitle>{title}</AlertTitle>
            <AlertDescription>
                {description}
            </AlertDescription>
        </Alert>
    )
}