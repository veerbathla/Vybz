import { Routes, Route, Navigate } from "react-router-dom";

import CallPage from "./pages/CallPage";
import ChatPage from "./pages/ChatPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import NotificationsPage from "./pages/NotificationPage";
import OnboardingPage from "./pages/OnboardingPage";
import SignupPage from "./pages/SignupPage";
import toast, { Toaster } from 'react-hot-toast';
import { useQuery } from "@tanstack/react-query";
import { useEffect,useState } from "react";
 import { axiosInstance } from "./lib/axios.jsx";
import PageLoader from "./components/PageLoader.jsx";
import useAuthUser from "./hooks/useAuthUser.jsx";
import Layout from "./components/Layout.jsx";
import { useThemeStore } from "./store/useThemeStore.jsx";
export default function App() {

//  // tanstack data
//  const {data:authData,isLoading,error}= useQuery({
  
//    queryKey:["authUser"],

//    queryFn:async()=>{
//     const res=await axiosInstance.get("auth/me");
//  return res.data;
//    },
//   retry: false,//auth check
//   });
 const {isLoading,authUser}=useAuthUser()
  const isAuthenticated = Boolean(authUser);
  const isOnboarded = authUser?.isOnboarded;
  const {theme}=useThemeStore();
  if(isLoading) return <PageLoader />
 console.log("AUTH USER:", authUser);
console.log("IS ONBOARDED:", isOnboarded);
console.log("THEME:", theme);
  return (
    <div className="h-screen" data-theme={theme}>
      <Toaster position="top-center" />
      <Routes>
        <Route
        path="/"
        element={
          isAuthenticated && isOnboarded ?
          (
          <Layout showSidebar={true}>
            <HomePage />
          </Layout>
        ):
          (
            <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
          )
        } />
        <Route path="/signup"  element={!authUser?<SignupPage /> :<Navigate to={
          isOnboarded ? "/" : "/onboarding"
        }/>} />
        <Route path="/login" element={!isAuthenticated?<LoginPage />:<Navigate to={
          isOnboarded ? "/" : "/onboarding"
        }/>} />
        <Route path="/notifications" element={isAuthenticated && isOnboarded ? (
          <Layout showSidebar={true}>
           <NotificationsPage /> 
          </Layout>
        ):(
          <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
        )} />
        <Route path="/chat/:id" element={
          isAuthenticated && isOnboarded ?(
            <Layout showSidebar={false}>
              <ChatPage />
            </Layout>
          ):(
            <Navigate to={!isAuthenticated ? "/login" : "/onboarding" }/>
          )
        } />
        <Route path="/call/:id" element={
          isAuthenticated && isOnboarded ?(
            <CallPage />
          ):(
            <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
          )
        }/>
        <Route path="/onboarding" element={isAuthenticated ?(
          !isOnboarded ?(
            <OnboardingPage />
          ):(
            <Navigate to="/" />
          )
        ):(
          <Navigate to="/login"/>
        )} />
         </Routes>
      
    </div>
  );
}