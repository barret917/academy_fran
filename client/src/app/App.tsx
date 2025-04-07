import { Layout, Content, Footer } from "./App.style";
import { GlobalStyle } from "./GlobalStyle";
import { Header } from "@widgets/Header";
import { FooterComponent } from "@/widgets/Footer";
import { Home } from "@/pages/Home/Home";
import { Course } from "@/pages/Course/ui/Course";
import { Routes, Route } from "react-router-dom";
import { TeacherProfile } from "@/pages/Teacher";
import { useScrollTop } from "@/shared/hooks/useScrollTop";
import { lazy, Suspense, useEffect } from "react";
import { useUserStore } from "@/entities/User/model";
import { useAuthHydration } from "@/shared/hooks/useAuthHydration";
import { PrivateRoute } from "@/shared/private/PrivateRouter";
import { MyCourses } from "@/pages/Profile/ProfileCourse/ui/ProfileCourse";
const AdmissionDisciplin = lazy(
  () => import("@/pages/AdmissionDisciplin/AdmissionDisciplin")
);
const AdminPanel = lazy(() => import("@/pages/Admin/Admin"));
import Profile from "@/pages/Profile/Profile";
import ProfileInfo from "@/pages/Profile";
import TeacherJournalPage from "@/pages/AdminTeacher/TeacherJournalPage/TeacherJournalPage";
const ProfileCertificate = lazy(
  () => import("@/pages/Profile/ProfileCertificate")
);
const ProfileHistory = lazy(() => import("@/pages/Profile/ProfileHistory"));
const AdminTeacher = lazy(() => import("@/pages/AdminTeacher/AdminTeacher"));
const TeacherRequestsPage = lazy(
  () => import("@/pages/AdminTeacher/TeacherRequestsPage")
);

function App() {
  const fetchUser = useUserStore((state: any) => state.fetchUser);
  const { user } = useUserStore();
  const { hydrated } = useAuthHydration();

  useScrollTop();
  useEffect(() => {
    if (hydrated) {
      fetchUser();
    }
  }, [hydrated]);

  return (
    <>
      <GlobalStyle />
      <Layout>
        <Header />
        <Content>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/teachers/:id" element={<TeacherProfile />} />
            <Route path="/courses/:slug" element={<Course />} />
            <Route
              path="/discipline"
              element={
                <Suspense fallback={<div>Загрузка...</div>}>
                  <PrivateRoute>
                    <AdmissionDisciplin />
                  </PrivateRoute>
                </Suspense>
              }
            />
            {user?.role == "user" ? (
              <>
                <Route
                  path="/profile/:userId"
                  element={
                    <PrivateRoute>
                      <Profile />
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/profile/:infoId/info"
                  element={
                    <PrivateRoute>
                      <ProfileInfo />
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/profile/:userId/course"
                  element={
                    <PrivateRoute>
                      <MyCourses />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/profile/:userId/history"
                  element={
                    <PrivateRoute>
                      <Suspense fallback={<div>Загрузка...</div>}>
                        <ProfileHistory />
                      </Suspense>
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/profile/:userId/certificates"
                  element={
                    <PrivateRoute>
                      <Suspense fallback={<div>Загрузка...</div>}>
                        <ProfileCertificate />
                      </Suspense>
                    </PrivateRoute>
                  }
                />
              </>
            ) : null}

            {user?.role == "admin" ? (
              <Route
                path="/profile/admin"
                element={
                  <Suspense fallback={<div>Загрузка...</div>}>
                    <AdminPanel />
                  </Suspense>
                }
              />
            ) : null}

            {user?.role == "teacher" ? (
              <>
                <Route
                  path="/teacher/:infoId/info"
                  element={
                    <PrivateRoute>
                      <ProfileInfo />
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/teacher/:userId"
                  element={
                    <PrivateRoute>
                      <Suspense fallback={<div>Загрузка...</div>}>
                        <AdminTeacher />
                      </Suspense>
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/teacher/:userId/applications"
                  element={
                    <PrivateRoute>
                      <Suspense fallback={<div>Загрузка...</div>}>
                        <TeacherRequestsPage />
                      </Suspense>
                    </PrivateRoute>
                  }
                />

                <Route
                  path="/teacher/:userId/journal"
                  element={
                    <PrivateRoute>
                      <Suspense fallback={<div>Загрузка...</div>}>
                        <TeacherJournalPage />
                      </Suspense>
                    </PrivateRoute>
                  }
                />
              </>
            ) : null}
          </Routes>
        </Content>
        <Footer>
          <FooterComponent />
        </Footer>
      </Layout>
    </>
  );
}

export default App;
