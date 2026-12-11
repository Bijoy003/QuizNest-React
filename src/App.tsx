import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import ProtectedRoute from "@/features/auth/components/ProtectedRoute";
import RequireRole from "@/features/auth/components/RequireRole";
import { ROUTE_PATTERNS, UI_TEXT, USER_ROLES } from "@/constants";

const HomePage = lazy(() => import("@/features/home/HomePage"));
const LoginPage = lazy(() => import("@/features/auth/pages/LoginPage"));
const RegisterPage = lazy(() => import("@/features/auth/pages/RegisterPage"));
const UnauthorizedPage = lazy(() => import("@/features/auth/pages/UnauthorizedPage"));
const NotFoundPage = lazy(() => import("@/features/auth/pages/NotFoundPage"));

const AppLayout = lazy(() => import("@/components/layout/AppLayout"));
const InstructorPage = lazy(() => import("@/features/auth/pages/InstructorPage"));
const StudentPage = lazy(() => import("@/features/auth/pages/StudentPage"));

const InstructorCoursesPage = lazy(() => import("@/features/courses/pages/InstructorCoursesPage"));
const CreateCoursePage = lazy(() => import("@/features/courses/pages/CreateCoursePage"));
const EditCoursePage = lazy(() => import("@/features/courses/pages/EditCoursePage"));
const StudentCoursesPage = lazy(() => import("@/features/courses/pages/StudentCoursesPage"));

const CourseQuestionsPage = lazy(() => import("@/features/questions/pages/CourseQuestionsPage"));
const CreateQuestionPage = lazy(() => import("@/features/questions/pages/CreateQuestionPage"));
const EditQuestionPage = lazy(() => import("@/features/questions/pages/EditQuestionPage"));

const InstructorSessionsPage = lazy(() => import("@/features/sessions/pages/InstructorSessionsPage"));
const CreateSessionPage = lazy(() => import("@/features/sessions/pages/CreateSessionPage"));
const SessionDetailsPage = lazy(() => import("@/features/sessions/pages/SessionDetailsPage"));
const StudentSessionsPage = lazy(() => import("@/features/sessions/pages/StudentSessionsPage"));
const InstructorSessionSubmissionsPage = lazy(
    () => import("@/features/sessions/pages/InstructorSessionSubmissionsPage"),
);
const InstructorSubmissionDetailsPage = lazy(
    () => import("@/features/sessions/pages/InstructorSubmissionDetailsPage"),
);

const StudentSubmissionsPage = lazy(() => import("@/features/submissions/pages/StudentSubmissionsPage"));
const SubmissionDetailsPage = lazy(() => import("@/features/submissions/pages/SubmissionDetailsPage"));

const NotificationsPage = lazy(() => import("@/features/notifications/pages/NotificationsPage"));

function App() {
    return (
        <Suspense fallback={<div className="p-8 text-center text-gray-500">{UI_TEXT.common.loading}</div>}>
            <Routes>
                <Route path={ROUTE_PATTERNS.home} element={<HomePage />} />
                <Route path={ROUTE_PATTERNS.login} element={<LoginPage />} />
                <Route path={ROUTE_PATTERNS.register} element={<RegisterPage />} />
                <Route path={ROUTE_PATTERNS.unauthorized} element={<UnauthorizedPage />} />

                <Route element={<ProtectedRoute />}>
                    <Route element={<AppLayout />}>
                        <Route path={ROUTE_PATTERNS.sessionDetails} element={<SessionDetailsPage />} />
                        <Route path={ROUTE_PATTERNS.notifications} element={<NotificationsPage />} />

                        <Route element={<RequireRole role={USER_ROLES.INSTRUCTOR} />}>
                            <Route path={ROUTE_PATTERNS.instructor.dashboard} element={<InstructorPage />} />
                            <Route path={ROUTE_PATTERNS.instructor.courses} element={<InstructorCoursesPage />} />
                            <Route path={ROUTE_PATTERNS.instructor.newCourse} element={<CreateCoursePage />} />
                            <Route path={ROUTE_PATTERNS.instructor.editCourse} element={<EditCoursePage />} />
                            <Route path={ROUTE_PATTERNS.instructor.courseQuestions} element={<CourseQuestionsPage />} />
                            <Route path={ROUTE_PATTERNS.instructor.newQuestion} element={<CreateQuestionPage />} />
                            <Route path={ROUTE_PATTERNS.instructor.editQuestion} element={<EditQuestionPage />} />
                            <Route path={ROUTE_PATTERNS.instructor.sessions} element={<InstructorSessionsPage />} />
                            <Route path={ROUTE_PATTERNS.instructor.newSession} element={<CreateSessionPage />} />
                            <Route
                                path={ROUTE_PATTERNS.instructor.sessionSubmissions}
                                element={<InstructorSessionSubmissionsPage />}
                            />
                            <Route
                                path={ROUTE_PATTERNS.instructor.submissionDetails}
                                element={<InstructorSubmissionDetailsPage />}
                            />
                        </Route>

                        <Route element={<RequireRole role={USER_ROLES.STUDENT} />}>
                            <Route path={ROUTE_PATTERNS.student.dashboard} element={<StudentPage />} />
                            <Route path={ROUTE_PATTERNS.student.courses} element={<StudentCoursesPage />} />
                            <Route path={ROUTE_PATTERNS.student.sessions} element={<StudentSessionsPage />} />
                            <Route path={ROUTE_PATTERNS.student.submissions} element={<StudentSubmissionsPage />} />
                            <Route path={ROUTE_PATTERNS.student.submissionDetails} element={<SubmissionDetailsPage />} />
                        </Route>
                    </Route>
                </Route>

                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
}

export default App;