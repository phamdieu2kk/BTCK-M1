// src/pages/Home.jsx
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "./Footer.jsx";

// ⚠️ THÊM các dòng import còn thiếu dưới đây:
import Banner from "../components/Banner";
import PopularCategories from "../components/PopularCategories";
import FeaturedCourses from "../components/FeaturedCourses";
import BannerWithTextAndImage from "../components/BannerWithTextAndImage";
import StatsSection from "../components/StatsSection";
import SkillSection from "../components/SkillSection";
import FeatureBanner from "../components/FeatureBanner";
import StudentFeedbacks from "../components/StudentFeedbacks";
import LatestArticles from "../components/LatestArticles";
import CallToAction from "../components/CallToAction";
import BlogCard from "../components/blog/BlogCard.jsx";


const courses = [
  {
    title: "Khóa học ReactJS",
    description: "Học ReactJS từ cơ bản đến nâng cao.",
    image: "https://source.unsplash.com/400x300/?coding,react",
  },
  {
    title: "Thiết kế UI/UX",
    description: "Thiết kế trải nghiệm người dùng chuyên nghiệp.",
    image: "https://source.unsplash.com/400x300/?design,ui",
  },
];

export default function Home() {
  return (
    <div>
      {/* <Navbar /> */}
      <Banner />
      <PopularCategories />
      <FeaturedCourses />
      <BannerWithTextAndImage />
      <StatsSection />
      <SkillSection />
      <FeatureBanner />
      <StudentFeedbacks />
      <CallToAction />
      <LatestArticles />

      {/* Footer nên nằm trong cùng 1 div */}
      <Footer />
    </div>
  );
}
