/* -------------------------------------------------------------------------- */
/*                                    App                                     */
/* -------------------------------------------------------------------------- */

export const APP = {
    name: "QuizNest",
    tagline: "Learn together. Think deeper. Answer smarter.",
} as const;

/* -------------------------------------------------------------------------- */
/*                                   Routes                                   */
/* -------------------------------------------------------------------------- */

/** Route patterns for the <Route path={...}> definitions in App.tsx. */
export const ROUTE_PATTERNS = {
    home: "/",
    login: "/login",
    register: "/register",
    unauthorized: "/unauthorized",
    notifications: "/notifications",
    sessionDetails: "/sessions/:sessionId",
    instructor: {
        dashboard: "/instructor",
        courses: "/instructor/courses",
        newCourse: "/instructor/courses/new",
        editCourse: "/instructor/courses/:id/edit",
        courseQuestions: "/instructor/courses/:courseId/questions",
        newQuestion: "/instructor/courses/:courseId/questions/new",
        editQuestion: "/instructor/courses/:courseId/questions/:questionId/edit",
        sessions: "/instructor/sessions",
        newSession: "/instructor/sessions/new",
        sessionSubmissions: "/instructor/sessions/:sessionId/submissions",
        submissionDetails: "/instructor/sessions/:sessionId/submissions/:submissionId",
    },
    student: {
        dashboard: "/student",
        courses: "/student/courses",
        sessions: "/student/sessions",
        submissions: "/student/submissions",
        submissionDetails: "/student/submissions/:submissionId",
    },
} as const;

/** Concrete paths and builders for links and navigation calls. */
export const ROUTES = {
    home: "/",
    login: "/login",
    unauthorized: "/unauthorized",
    notifications: "/notifications",
    register: "/register",
    sessionDetails: (sessionId: string) => `/sessions/${sessionId}`,
    instructor: {
        dashboard: "/instructor",
        courses: "/instructor/courses",
        newCourse: "/instructor/courses/new",
        editCourse: (id: string) => `/instructor/courses/${id}/edit`,
        courseQuestions: (courseId: string) => `/instructor/courses/${courseId}/questions`,
        newQuestion: (courseId: string) => `/instructor/courses/${courseId}/questions/new`,
        editQuestion: (courseId: string, questionId: string) =>
            `/instructor/courses/${courseId}/questions/${questionId}/edit`,
        sessions: "/instructor/sessions",
        newSession: "/instructor/sessions/new",
        sessionSubmissions: (sessionId: string) => `/instructor/sessions/${sessionId}/submissions`,
        submissionDetails: (sessionId: string, submissionId: string) =>
            `/instructor/sessions/${sessionId}/submissions/${submissionId}`,
    },
    student: {
        dashboard: "/student",
        courses: "/student/courses",
        sessions: "/student/sessions",
        submissions: "/student/submissions",
        submissionDetails: (submissionId: string) => `/student/submissions/${submissionId}`,
    },
} as const;

/* -------------------------------------------------------------------------- */
/*                                  Storage                                   */
/* -------------------------------------------------------------------------- */

export const STORAGE_KEYS = {
    courses: "quiznest_courses",
    questions: "quiznest_questions",
    sessions: "quiznest_sessions",
    enrollments: "quiznest_enrollments",
    submissions: "quiznest_submissions",
    notifications: "quiznest_notifications",
    accounts: "quiznest_accounts",
    auth: "quiznest-auth",
    notificationEvent: (sessionId: string, eventType: string, userId: string) =>
        `quiznest_notification_${sessionId}_${eventType}_${userId}`,
} as const;

export const STORAGE_VALUES = {
    TRUE: "true",
} as const;

/* -------------------------------------------------------------------------- */
/*                               Domain values                                */
/* -------------------------------------------------------------------------- */

export const USER_ROLES = {
    INSTRUCTOR: "INSTRUCTOR",
    STUDENT: "STUDENT",
} as const;
export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];
export const USER_ROLE_VALUES = [USER_ROLES.INSTRUCTOR, USER_ROLES.STUDENT] as const;

export const SESSION_STATUSES = {
    SCHEDULED: "SCHEDULED",
    OPEN: "OPEN",
    COMPLETED: "COMPLETED",
    CANCELLED: "CANCELLED",
} as const;
export type SessionStatus = (typeof SESSION_STATUSES)[keyof typeof SESSION_STATUSES];
export const SESSION_STATUS_VALUES = [
    SESSION_STATUSES.SCHEDULED,
    SESSION_STATUSES.OPEN,
    SESSION_STATUSES.COMPLETED,
    SESSION_STATUSES.CANCELLED,
] as const;

export const QUESTION_TYPES = {
    SHORT_ANSWER: "SHORT_ANSWER",
    LONG_ANSWER: "LONG_ANSWER",
} as const;
export type QuestionType = (typeof QUESTION_TYPES)[keyof typeof QUESTION_TYPES];
export const QUESTION_TYPE_VALUES = [QUESTION_TYPES.SHORT_ANSWER, QUESTION_TYPES.LONG_ANSWER] as const;

export const NOTIFICATION_TYPES = {
    SESSION_SCHEDULED: "SESSION_SCHEDULED",
    SESSION_REMINDER: "SESSION_REMINDER",
    SESSION_STARTED: "SESSION_STARTED",
    SESSION_COMPLETED: "SESSION_COMPLETED",
    SUBMISSION_RECEIVED: "SUBMISSION_RECEIVED",
    ANNOUNCEMENT: "ANNOUNCEMENT",
} as const;
export type NotificationType = (typeof NOTIFICATION_TYPES)[keyof typeof NOTIFICATION_TYPES];
export const NOTIFICATION_TYPE_VALUES = [
    NOTIFICATION_TYPES.SESSION_SCHEDULED,
    NOTIFICATION_TYPES.SESSION_REMINDER,
    NOTIFICATION_TYPES.SESSION_STARTED,
    NOTIFICATION_TYPES.SESSION_COMPLETED,
    NOTIFICATION_TYPES.SUBMISSION_RECEIVED,
    NOTIFICATION_TYPES.ANNOUNCEMENT,
] as const;

export const FILTERS = {
    ALL: "ALL",
} as const;
export type FilterAll = (typeof FILTERS)[keyof typeof FILTERS];

export const SESSION_FILTERS = [FILTERS.ALL, ...SESSION_STATUS_VALUES] as const;
export type SessionFilter = (typeof SESSION_FILTERS)[number];

export const QUESTION_TYPE_FILTERS = [FILTERS.ALL, ...QUESTION_TYPE_VALUES] as const;
export type QuestionTypeFilter = (typeof QUESTION_TYPE_FILTERS)[number];

/* -------------------------------------------------------------------------- */
/*                                   Labels                                   */
/* -------------------------------------------------------------------------- */

export const LABELS = {
    userRole: {
        INSTRUCTOR: "Instructor",
        STUDENT: "Student",
    },
    sessionStatus: {
        SCHEDULED: "Scheduled",
        OPEN: "Open",
        COMPLETED: "Completed",
        CANCELLED: "Cancelled",
    },
    sessionFilter: {
        ALL: "All Sessions",
    },
    questionType: {
        SHORT_ANSWER: "Short Answer",
        LONG_ANSWER: "Long Answer",
    },
    questionTypeFilter: {
        ALL: "All Types",
    },
    courseStatus: {
        active: "Active",
        inactive: "Inactive",
    },
    submissionStatus: {
        submitted: "Submitted",
        notSubmitted: "Not Submitted",
    },
} as const;

/* -------------------------------------------------------------------------- */
/*                                  Messages                                  */
/* -------------------------------------------------------------------------- */

export const MESSAGES = {
    common: {
        somethingWentWrong: "Something went wrong. Please try again.",
        courseNotFound: "Course not found.",
        sessionNotFound: "Session not found.",
        questionNotFound: "Question not found.",
        notAuthorizedCourse: "You are not authorized to manage this course.",
        storageError: (key: string) => `Failed to persist "${key}" to LocalStorage.`,
    },
    auth: {
        invalidEmail: "Please provide a valid email address.",
        loginFailed: "Login failed.",
        registerFailed: "Registration failed.",
        nameMin: "Name must contain at least 2 characters.",
        nameMax: "Name cannot exceed 60 characters.",
        passwordMin: "Password must contain at least 6 characters.",
        passwordMax: "Password cannot exceed 72 characters.",
        passwordMismatch: "Passwords do not match.",
        rolesRequired: "Select at least one role.",
        emailTaken: "An account with this email already exists.",
    },
    course: {
        titleRequired: "Title and description are required.",
        titleMin: "Title must contain at least 3 characters.",
        titleMax: "Title cannot exceed 100 characters.",
        descriptionMin: "Description must contain at least 10 characters.",
        descriptionMax: "Description cannot exceed 5000 characters.",
        deleteConfirm: "Are you sure you want to delete this course?",
    },
    question: {
        titleMin: "Title must contain at least 3 characters.",
        titleMax: "Title cannot exceed 150 characters.",
        contentMin: "Question must contain at least 20 characters.",
        contentMax: "Question cannot exceed 5000 characters.",
        wrongCourse: "Question does not belong to this course.",
        notAuthorizedEdit: "You are not authorized to edit this question.",
        deleteConfirm: (title: string) => `Delete "${title}"?`,
    },
    session: {
        instructorIdRequired: "Instructor ID is required.",
        notAuthorizedManage: "You are not authorized to manage this course.",
        inactiveCourse: "Cannot schedule a session for an inactive course.",
        invalidDateTime: "Invalid session date or time.",
        futureRequired: "Session must be scheduled for a future date and time.",
        noQuestions: "This course has no questions. Add questions before scheduling a session.",
        allQuestionsUsed: "All questions have been used. Add new questions before scheduling another session.",
        duplicate: "A session is already scheduled for this date and time.",
        notAuthorizedCancel: "You are not authorized to cancel this session.",
        noUnusedQuestions: "No unused questions available for this course.",
        onlyScheduledCanCancel: "Only scheduled sessions can be cancelled.",
        cancelConfirm: "Are you sure you want to cancel this session?",
        selectCourse: "Please select a course.",
        selectDateTime: "Please select a date and time.",
        failedToLoad: "Failed to load sessions.",
        failedToLoadDetail: "Something went wrong while loading your Q&A sessions. Please try again.",
        failedToCancel: "Failed to cancel the session. Please try again.",
        notFoundTitle: "Session not found",
        notFoundDescription: "This Q&A session could not be found.",
        authRequiredTitle: "Authentication required",
        authRequiredDescription: "Please sign in to view this session.",
        accessDeniedTitle: "Access denied",
        accessDeniedDescription: "You don't have permission to access this Q&A session.",
    },
    enrollment: {
        alreadyEnrolled: "You are already enrolled in this course.",
        inactive: "This course is currently inactive.",
        instructorCannotEnroll: "Instructors cannot enroll in their own courses.",
        notFound: "Enrollment not found.",
    },
    submission: {
        notStarted: "This session has not started yet.",
        deadlinePassed: "The submission deadline has passed.",
        cancelled: "This session has been cancelled.",
        notEnrolled: "You are not enrolled in this course.",
        alreadySubmitted: "You have already submitted an answer.",
        answerEmpty: "Answer cannot be empty.",
        alreadySubmittedForSession: "You have already submitted an answer for this session.",
        answerRequired: "Answer is required.",
        answerMax: "Answer cannot exceed 5000 characters.",
        notFoundTitle: "Submission Not Found",
        notFoundDescription: "This submission doesn't exist or you don't have permission to access it.",
    },
    notification: {
        noRecipients: "No students are enrolled in this course yet.",
        titleMin: "Title must contain at least 3 characters.",
        titleMax: "Title cannot exceed 120 characters.",
        messageMin: "Message must contain at least 3 characters.",
        messageMax: "Message cannot exceed 1000 characters.",
        announceFailed: "Could not send the announcement. Please try again.",
    },
} as const;

/* -------------------------------------------------------------------------- */
/*                                  UI copy                                   */
/* -------------------------------------------------------------------------- */

export const UI_TEXT = {
    common: {
        loading: "Loading...",
        back: "Back",
        dashboard: "Dashboard",
        logout: "Logout",
        goHome: "Go Home",
        goToDashboard: "Go to Dashboard",
        unknownCourse: "Unknown Course",
        course: "Course",
        viewAll: "View All →",
        details: "Details →",
        manage: "Manage →",
        delete: "Delete",
        cancel: "Cancel",
        cancelling: "Cancelling...",
        saving: "Saving...",
        deletingCourse: "Deleting course...",
        deletingQuestion: "Deleting question...",
        loadingCourses: "Loading courses...",
        loadingCourse: "Loading course...",
        loadingQuestions: "Loading questions...",
        loadingQuestion: "Loading question...",
        loadingSessions: "Loading sessions...",
        failedToLoadDashboard: "Failed to load your dashboard. Please try again.",
        backToQuestions: "Back to Questions",
        retry: "Retry",
        loadFailed: "Something went wrong while loading this page. Please try again.",
        previous: "Previous",
        next: "Next",
        pageOf: (page: number, pageCount: number) => `Page ${page} of ${pageCount}`,
    },
    navigation: {
        breadcrumb: "Breadcrumb",
        back: "Back",
        backToDashboard: "Back to Dashboard",
        backToCourses: "Back to Courses",
        backToQuestions: "Back to Questions",
        backToSessions: "Back to Sessions",
        backToSession: "Back to Session",
        backToSessionSubmissions: "Back to Session Submissions",
        backToMySubmissions: "Back to My Submissions",
    },
    nav: {
        features: "Features",
        howItWorks: "How It Works",
        login: "Login",
        getStarted: "Get Started",
    },
    sidebar: {
        menuGroup: "Menu",
        accountGroup: "Account",
        dashboard: "Dashboard",
        myCourses: "My Courses",
        browseCourses: "Browse Courses",
        sessions: "Q&A Sessions",
        submissions: "My Submissions",
        notifications: "Notifications",
        home: "Back to Home",
        toggle: "Toggle sidebar",
    },
    auth: {
        login: {
            title: "Welcome back",
            subtitle: "Sign in to continue to QuizNest.",
            email: "Email",
            password: "Password",
            submit: "Sign In",
            submitting: "Signing in...",
            demoTitle: "Demo accounts",
            demoDescription: "Click an account to sign in instantly.",
            noAccount: "Don't have an account?",
            createAccount: "Create one",
        },
        register: {
            title: "Create your account",
            subtitle: "Join QuizNest and start learning today.",
            name: "Full Name",
            namePlaceholder: "e.g. Ada Lovelace",
            email: "Email",
            emailPlaceholder: "you@example.com",
            password: "Password",
            passwordPlaceholder: "At least 6 characters",
            confirmPassword: "Confirm Password",
            roles: "I am joining as",
            rolesHint: "Select every role you want to use.",
            submit: "Create Account",
            submitting: "Creating account...",
            haveAccount: "Already have an account?",
            signIn: "Sign in",
        },
        notFound: {
            title: "Page not found",
            description: "The page you are looking for doesn't exist or may have been moved.",
        },
        unauthorized: {
            title: "Access Denied",
            description: "You don't have permission to access this page.",
        },
    },
    home: {
        hero: {
            badge: "A smarter way to learn",
            title: {
                lead: "Learn together.",
                highlight: "Think deeper.",
                tail: "Answer smarter.",
            },
            description:
                "Join courses, challenge your knowledge, and answer carefully selected questions in focused, timed learning sessions.",
            getStarted: "Get Started",
            learnHowItWorks: "Learn How It Works",
            bullets: ["✓ Structured courses", "✓ Timed challenges"],
            preview: {
                upcoming: "Upcoming session",
                courseTitle: "React Fundamentals",
                status: "Scheduled",
                nextSession: "Next Q&A Session",
                countdown: "01:00:00",
                answerWithin: "Answer within the session window",
                progress: "Course Progress",
                progressValue: "75%",
                questionsCompleted: "Questions completed",
                questionsValue: "12 / 16",
            },
        },
        features: {
            eyebrow: "Features",
            title: "Everything you need to learn smarter",
            description: "A focused learning experience designed to help you practice, think, and grow.",
            items: [
                {
                    title: "Structured Courses",
                    description: "Explore courses, enroll, and keep all your learning organized.",
                    icon: "📚",
                },
                {
                    title: "Timed Q&A Sessions",
                    description: "Challenge your understanding with scheduled, time-limited questions.",
                    icon: "⏱️",
                },
                {
                    title: "Randomized Questions",
                    description: "Discover new questions and test your knowledge without repetition.",
                    icon: "🎯",
                },
            ],
        },
        howItWorks: {
            eyebrow: "How it works",
            title: "Simple learning. Meaningful progress.",
            steps: [
                {
                    number: "01",
                    title: "Join a Course",
                    description: "Browse courses and enroll in the ones you want to learn.",
                },
                {
                    number: "02",
                    title: "Prepare & Practice",
                    description: "Review your course materials and prepare for upcoming questions.",
                },
                {
                    number: "03",
                    title: "Answer on Time",
                    description: "Join scheduled sessions and submit your answer within the time limit.",
                },
                {
                    number: "04",
                    title: "Track Your Progress",
                    description: "Review your activity and continue improving your knowledge.",
                },
            ],
        },
        cta: {
            title: "Ready to challenge yourself?",
            description: "Join a course, participate in timed sessions, and make every learning opportunity count.",
            button: "Get Started Today",
        },
        footer: {
            tagline: "Learn together. Think deeper. Answer smarter.",
            copyright: (year: number) => `© ${year} QuizNest. All rights reserved.`,
        },
    },
    instructor: {
        dashboard: {
            title: "Instructor Dashboard",
            fallbackName: "Instructor",
            welcome: (name: string) => `Welcome back, ${name}! Manage your courses and Q&A sessions.`,
            scheduleSession: "+ Schedule Q&A Session",
            stats: {
                courses: { title: "My Courses", description: "Courses you manage" },
                questions: { title: "Questions", description: "Questions in your question bank" },
                scheduled: { title: "Scheduled Sessions", description: "Upcoming Q&A sessions" },
                active: { title: "Active Sessions", description: "Currently open for students" },
            },
            quickActions: {
                title: "Quick Actions",
                manageCourses: { title: "Manage Courses", description: "Create and update your courses" },
                qaSessions: { title: "Q&A Sessions", description: "View and manage scheduled sessions" },
            },
            myCourses: { title: "My Courses", viewAll: "View All →" },
            emptyCourses: {
                title: "No courses yet",
                description: "Create your first course to get started.",
                action: "Create Course",
            },
            recentSessions: { title: "Recent Q&A Sessions", viewAll: "View All →" },
            emptySessions: {
                title: "No sessions scheduled",
                description: "Schedule a Q&A session to engage with your students.",
                action: "Schedule Session",
            },
            sessionOverview: {
                title: "Session Overview",
                upcoming: { title: "Upcoming", description: "Sessions waiting to start" },
                active: { title: "Currently Active", description: "Sessions accepting answers" },
                completed: { title: "Completed", description: "Sessions that have ended" },
            },
            courseCard: {
                noDescription: "No course description available.",
                course: "Course",
            },
            sessionRow: { details: "Details →" },
        },
    },
    student: {
        dashboard: {
            fallbackName: "Student",
            welcome: (name: string) => `Welcome back, ${name}!`,
            subtitle: "Continue learning and keep track of your Q&A sessions.",
            stats: {
                enrolledCourses: "Enrolled Courses",
                availableCourses: "Available Courses",
                upcomingSessions: "Upcoming Sessions",
                activeSessions: "Active Sessions",
                submittedAnswers: "Submitted Answers",
            },
            quickActions: {
                title: "Quick Actions",
                myCourses: { title: "My Courses", description: "Continue your enrolled courses" },
                browseCourses: { title: "Browse Courses", description: "Explore and enroll in courses" },
                qaSessions: { title: "Q&A Sessions", description: "View upcoming and active sessions" },
                mySubmissions: { title: "My Submissions", description: "View your submitted answers" },
            },
            myCourses: {
                title: "My Courses",
                description: "Courses you are currently enrolled in.",
                browse: "Browse Courses →",
            },
            emptyEnrolled: {
                title: "No enrolled courses",
                description: "Explore the course catalog and enroll in a course to get started.",
                action: "Browse Courses",
            },
            sessions: {
                title: "Q&A Sessions",
                description: "Upcoming sessions and sessions currently in progress.",
                viewAll: "View All →",
            },
            emptySessions: {
                title: "No Q&A sessions yet",
                description: "Your instructors haven't scheduled any sessions for your enrolled courses yet.",
            },
            discover: {
                title: "Discover Courses",
                description: "Explore courses you haven't enrolled in yet.",
                viewCatalog: "View Catalog →",
            },
            emptyAvailable: {
                title: "No available courses",
                description: "You are enrolled in all currently available courses.",
            },
            submissions: {
                title: "My Submissions",
                description: "Your recent submitted answers.",
                viewHistory: "View History →",
            },
            emptySubmissions: {
                title: "No submissions yet",
                description: "Your submitted answers will appear here after you participate in a Q&A session.",
            },
            totalSubmitted: "Total Submitted Answers",
            viewSubmissions: "View Submissions",
            courseCard: { viewCourse: "View Course", enroll: "Enroll" },
            sessionCard: { join: "Join Session", view: "View Session", viewDetails: "View Details" },
        },
    },
    courses: {
        instructorList: {
            title: "My Courses",
            subtitle: "Manage your courses and learning content.",
            create: "+ Create Course",
            emptyTitle: "No courses yet",
            emptyDescription: "Create your first course to get started.",
            emptyAction: "Create your first course",
            deleting: "Deleting course...",
        },
        create: {
            title: "Create Course",
            subtitle: "Create a course for your students.",
        },
        edit: {
            notFound: "Course not found.",
            title: "Edit Course",
            subtitle: "Update your course information.",
            submit: "Update Course",
        },
        form: {
            titleLabel: "Course Title",
            descriptionLabel: "Course Description",
            titlePlaceholder: "e.g. React Fundamentals",
            descriptionPlaceholder: "Describe what students will learn...",
            defaultSubmit: "Create Course",
            saving: "Saving...",
        },
        card: {
            badge: "Course",
            manageQuestions: "Manage Questions",
            edit: "Edit Course",
            delete: "Delete",
        },
        studentCard: {
            enrolled: "✓ Enrolled",
            enrolling: "Enrolling...",
            enroll: "Enroll Now",
        },
        studentList: {
            title: "Explore Courses",
            subtitle: "Discover courses and start learning.",
            searchPlaceholder: "Search courses...",
            emptyTitle: "No courses found",
            emptyDescription: "Try changing your search.",
            enrolledSuccess: "Successfully enrolled in the course.",
        },
    },
    questions: {
        list: {
            failedToLoadCourse: "Failed to load course.",
            unauthorized: "You are not authorized to manage this course.",
            back: "Back to Courses",
            subtitle: "Question Bank",
            add: "+ Add Question",
            total: "Total Questions",
            deleting: "Deleting question...",
        },
        create: {
            notFound: "Course not found.",
            unauthorized: "You are not authorized to manage this course.",
            back: "Back to Questions",
            title: "Create Question",
            subtitle: "Add a new question to your question bank.",
        },
        edit: {
            notFound: "Question not found.",
            wrongCourse: "Question does not belong to this course.",
            unauthorized: "You are not authorized to edit this question.",
            back: "Back to Questions",
            title: "Edit Question",
            subtitle: "Update your question.",
            submit: "Update Question",
        },
        form: {
            titleLabel: "Question Title",
            typeLabel: "Answer Type",
            contentLabel: "Question Content",
            titlePlaceholder: "e.g. Understanding React State",
            contentPlaceholder: "Write the complete question...",
            defaultSubmit: "Create Question",
            saving: "Saving...",
        },
        card: { edit: "Edit Question", delete: "Delete", usedTooltip: "This question is already used in a session, so it can no longer be edited." },
        listEmpty: {
            title: "No questions found",
            description: "Create your first question or adjust your search filters.",
        },
        search: {
            placeholder: "Search questions...",
            allTypes: "All Types",
        },
    },
    sessions: {
        instructorList: {
            failedTitle: "Failed to load sessions",
            failedDescription: "Something went wrong while loading your Q&A sessions. Please try again.",
            back: "Back to Dashboard",
            title: "Q&A Sessions",
            subtitle: "Schedule and manage your course Q&A sessions.",
            schedule: "+ Schedule Session",
            stats: {
                total: "Total Sessions",
                scheduled: "Scheduled",
                open: "Open Now",
                completed: "Completed",
                cancelled: "Cancelled",
            },
            filterTitle: "Filter Sessions",
            all: "All Sessions",
            filteredHeading: (label: string) => `${label} Sessions`,
            count: (count: number) => `${count} session(s)`,
            emptyTitle: "No sessions found",
            emptyDescription: "You haven't scheduled any Q&A sessions yet.",
            emptyFilteredDescription: (status: string) => `There are no ${status} sessions.`,
            emptyAction: "Schedule Your First Session",
            failedToCancel: "Failed to cancel the session. Please try again.",
            active: "Session is currently active",
            viewDetails: "View Details",
            viewSubmissions: "View Submissions",
        },
        studentList: {
            failed: "Failed to load sessions.",
            back: "Back to Dashboard",
            title: "My Q&A Sessions",
            subtitle: "View upcoming, active, and completed sessions for your enrolled courses.",
            open: "Open Sessions",
            upcoming: "Upcoming Sessions",
            completed: "Completed Sessions",
        },
        create: {
            failed: "Failed to load courses.",
            back: "Back to Sessions",
            title: "Schedule Q&A Session",
            subtitle: "Schedule a one-hour session for one of your courses.",
            noActiveTitle: "No active courses available",
            noActiveDescription: "Create an active course before scheduling a session.",
        },
        form: {
            courseLabel: "Course",
            selectCourse: "Select a course",
            dateLabel: "Session Start Date & Time",
            note: "Each session will remain open for exactly one hour.",
            autoTitle: "Automatic question selection",
            autoDescription: "A random unused question from the selected course will be assigned automatically.",
            submit: "Schedule Session",
            submitting: "Scheduling...",
        },
        details: {
            back: "Back to Sessions",
            courseFallback: "Course",
            title: "Q&A Session",
            subtitle: "Session details and participation",
            scheduledDate: "Scheduled Date",
            startTime: "Start Time",
            endTime: "End Time",
            startsIn: "Session Starts In",
            live: "Session Is Live",
            timeRemaining: (duration: string) => `Time Remaining: ${duration}`,
            completedTitle: "Session Completed",
            completedDescription: "The session submission deadline has passed.",
            cancelledTitle: "Session Cancelled",
            cancelledDescription: "This session is no longer available.",
            questionTitle: "Session Question",
            questionUnavailable: "Unable to load the session question.",
            yourSubmission: "Your Submission",
            submissionCancelled: "This session was cancelled. Submissions are not accepted.",
            checkingSubmission: "Checking your submission...",
            notStartedTitle: "Not started yet",
            notStartedDescription: "You can submit your answer when the session begins.",
            completedSubmissionTitle: "Session completed",
            completedSubmissionDescription: "The submission deadline has passed.",
            noSubmission: "You did not submit an answer for this session.",
            unavailable: "Submission is currently unavailable.",
        },
        submissionsPage: {
            accessDeniedTitle: "Access Denied",
            accessDeniedDescription: "You don't have permission to view these submissions.",
            backToSessions: "← Back to Sessions",
            title: "Session Submissions",
            studentSubmissions: "Student Submissions",
            submissionCount: (count: number) => `${count} submission(s)`,
            searchPlaceholder: "Search by student ID...",
            emptyTitle: "No submissions found",
            emptyDescription: "No students have submitted answers matching your search.",
            submittedAt: (date: string) => `Submitted ${date}`,
            reviewAnswer: "Review Answer",
        },
        submissionDetailsPage: {
            notFoundTitle: "Submission Not Found",
            notFoundDescription: "This submission doesn't exist or you don't have permission to access it.",
            backToSubmissions: "← Back to Submissions",
            title: "Student Answer Review",
            subtitle: "Review the student's submitted response.",
            studentInfo: "Student Information",
            studentId: "Student ID",
        },
        card: { viewSession: "View Session", cancel: "Cancel" },
        countdown: {
            startsIn: "Starts in",
            timeRemaining: "Time remaining",
            completed: "Session completed",
            cancelled: "Session cancelled",
        },
        list: {
            emptyTitle: "No sessions found",
            emptyDescription: "There are no sessions to display yet.",
        },
        overview: {
            totalStudents: "Total Students",
            submitted: "Submitted",
            notSubmitted: "Not Submitted",
            submissionRate: "Submission Rate",
            participation: "Participation",
        },
        info: {
            start: "Start",
            end: "End",
            duration: "Duration",
            oneHour: "1 hour",
        },
    },
    submissions: {
        detailsPage: {
            back: "← Back to My Submissions",
            backLabel: "Back to My Submissions",
            title: "Submission Details",
            subtitle: "Review the answer you submitted for this Q&A session.",
        },
        studentList: {
            back: "Back to Dashboard",
            title: "My Submissions",
            subtitle: "Review your submitted answers and submission history.",
            total: "Total Submissions",
            courses: "Courses",
            latest: "Latest Submission",
            emptyValue: "—",
            searchPlaceholder: "Search by course...",
            allCourses: "All Courses",
            loadFailed: "Failed to load your submissions. Please try again.",
        },
        form: {
            submittedTitle: "Answer Submitted",
            submittedDescription: "Your answer has been successfully submitted.",
            submittedAt: "Submitted at:",
            label: "Your Answer",
            shortPlaceholder: "Enter your answer...",
            longPlaceholder: "Write your answer...",
            submit: "Submit Answer",
            submitting: "Submitting...",
        },
        details: {
            information: "Submission Information",
            course: "Course",
            sessionId: "Session ID",
            submittedAt: "Submitted At",
            submissionId: "Submission ID",
            question: "Question",
            answer: "Your Answer",
            questionUnavailable: "Question content unavailable.",
        },
        card: {
            sessionId: "Session ID:",
            submitted: "Submitted",
            submittedAt: "Submitted At",
            view: "View Submission →",
        },
        list: {
            emptyTitle: "No submissions found",
            emptyDescription: "Your submitted answers will appear here.",
        },
        row: {
            studentId: "Student ID:",
            viewAnswer: "View Answer",
        },
    },
    notifications: {
        page: {
            title: "Notifications",
            subtitle: "Stay up to date with your courses and Q&A sessions.",
            markAllRead: "Mark All Read",
            clearAll: "Clear All",
            clearAllConfirm: "Delete all notifications? This cannot be undone.",
            total: "Total",
            unread: "Unread",
            read: "Read",
            all: "All Notifications",
            loading: "Loading notifications...",
            loadFailed: "Failed to load notifications. Please try again.",
        },
        bell: {
            ariaLabel: "Notifications",
            closeAriaLabel: "Close notifications",
            maxBadge: "99+",
        },
        dropdown: {
            title: "Notifications",
            markAllRead: "Mark all as read",
            loading: "Loading notifications...",
            viewAll: "View All Notifications",
        },
        item: {
            view: "View →",
            markAsRead: "Mark as read",
            delete: "Delete",
            justNow: "Just now",
            minutesAgo: (count: number) => `${count} minutes ago`,
            hoursAgo: (count: number) => `${count} hour(s) ago`,
        },
        list: {
            emptyTitle: "You're all caught up",
            emptyDescription: "Notifications about your courses and sessions will appear here.",
        },
        composer: {
            title: "Send an announcement",
            subtitle: "Post a message to every student enrolled in one of your courses.",
            course: "Course",
            coursePlaceholder: "Select a course",
            titleLabel: "Title",
            titlePlaceholder: "e.g. Class moved to Thursday",
            messageLabel: "Message",
            messagePlaceholder: "Write the announcement...",
            submit: "Send announcement",
            submitting: "Sending...",
            success: (count: number) => `Announcement sent to ${count} student${count === 1 ? "" : "s"}.`,
            noCourses: "You need a course before you can send announcements.",
            loadingCourses: "Loading your courses...",
        },
    },
} as const;

/* -------------------------------------------------------------------------- */
/*                            Notification copy                               */
/* -------------------------------------------------------------------------- */

export const NOTIFICATION_TEXT = {
    sessionScheduled: {
        title: "New Q&A Session Scheduled",
        message: (courseTitle: string, scheduledAt: string) =>
            `${courseTitle} has a new Q&A session on ${scheduledAt}.`,
    },
    sessionReminder: {
        title: "Upcoming Q&A Session",
        message: (courseTitle: string) => `${courseTitle} starts in approximately one hour.`,
    },
    sessionStarted: {
        title: "Q&A Session Started",
        message: (courseTitle: string) => `${courseTitle} Q&A session is now open.`,
    },
    sessionCompleted: {
        title: "Q&A Session Completed",
        message: (courseTitle: string) => `${courseTitle} Q&A session has ended.`,
    },
    unknownCourse: "Your course",
    eventKeys: {
        oneHourReminder: "ONE_HOUR_REMINDER",
        sessionStarted: "SESSION_STARTED",
        sessionCompleted: "SESSION_COMPLETED",
    },
} as const;

export const NOTIFICATION_ICONS: Record<NotificationType, string> = {
    SESSION_SCHEDULED: "📅",
    SESSION_REMINDER: "⏰",
    SESSION_STARTED: "🔴",
    SESSION_COMPLETED: "✅",
    SUBMISSION_RECEIVED: "📝",
    ANNOUNCEMENT: "📢",
};

/* -------------------------------------------------------------------------- */
/*                              Demo / seed data                              */
/* -------------------------------------------------------------------------- */

export const DEMO_PASSWORD = "Password123!";

export const DEMO_USERS = {
    instructor: {
        id: "instructor-demo",
        name: "Demo Instructor",
        email: "instructor@quiznest.demo",
        roles: [USER_ROLES.INSTRUCTOR],
    },
    student: {
        id: "student-demo",
        name: "Demo Student",
        email: "student@quiznest.demo",
        roles: [USER_ROLES.STUDENT],
    },
    mentor: {
        id: "mentor-demo",
        name: "Demo Mentor",
        email: "mentor@quiznest.demo",
        roles: [USER_ROLES.INSTRUCTOR, USER_ROLES.STUDENT],
    },
} as const;

export const SEED_COURSES = [
    {
        id: "course-1",
        title: "React Fundamentals",
        description: "Learn React components, hooks, state, and modern React development.",
        instructorId: DEMO_USERS.instructor.id,
    },
    {
        id: "course-2",
        title: "TypeScript Essentials",
        description: "Learn TypeScript types, interfaces, generics, and advanced concepts.",
        instructorId: DEMO_USERS.instructor.id,
    },
] as const;
