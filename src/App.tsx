import { Route, Routes } from "react-router";
import HomePage from "@/features/home/HomePage";
import LoginPage from "@/features/auth/pages/LoginPage";
import RegisterPage from "@/features/auth/pages/RegisterPage";
import InstructorPage from "@/features/auth/pages/InstructorPage";
import StudentPage from "@/features/auth/pages/StudentPage";
import UnauthorizedPage from "@/features/auth/pages/UnauthorizedPage";
import NotFoundPage from "@/features/auth/pages/NotFoundPage";
import ProtectedRoute from "@/features/auth/components/ProtectedRoute";
import RequireRole from "@/features/auth/components/RequireRole";
import AppLayout from "@/components/layout/AppLayout";
import InstructorCoursesPage from "@/features/courses/pages/InstructorCoursesPage";
import CreateCoursePage from "@/features/courses/pages/CreateCoursePage";
import EditCoursePage from "@/features/courses/pages/EditCoursePage";
import StudentCoursesPage from "@/features/courses/pages/StudentCoursesPage";
import CourseQuestionsPage from "@/features/questions/pages/CourseQuestionsPage";
import CreateQuestionPage from "@/features/questions/pages/CreateQuestionPage";
import EditQuestionPage from "@/features/questions/pages/EditQuestionPage";
import InstructorSessionsPage from "@/features/sessions/pages/InstructorSessionsPage";
import CreateSessionPage from "@/features/sessions/pages/CreateSessionPage";
import SessionDetailsPage from "@/features/sessions/pages/SessionDetailsPage";
import StudentSessionsPage from "@/features/sessions/pages/StudentSessionsPage";
import StudentSubmissionsPage from "@/features/submissions/pages/StudentSubmissionsPage";
import SubmissionDetailsPage from "@/features/submissions/pages/SubmissionDetailsPage";
import InstructorSessionSubmissionsPage from "@/features/sessions/pages/InstructorSessionSubmissionsPage";
import InstructorSubmissionDetailsPage from "@/features/sessions/pages/InstructorSubmissionDetailsPage";
import NotificationsPage from "@/features/notifications/pages/NotificationsPage";
import { ROUTE_PATTERNS, USER_ROLES } from "@/constants";

function App() {
    return (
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
    );
}

export default App;
