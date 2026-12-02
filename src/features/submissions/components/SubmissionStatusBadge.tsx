import { LABELS } from "@/constants";

interface SubmissionStatusBadgeProps {
    submitted: boolean;
}

export function SubmissionStatusBadge({ submitted }: SubmissionStatusBadgeProps) {
    const classes = submitted ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700";
    const label = submitted ? LABELS.submissionStatus.submitted : LABELS.submissionStatus.notSubmitted;

    return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${classes}`}>{label}</span>;
}
