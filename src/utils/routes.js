import HomePage from "../pages/HomePage";
import ImagesPage from "../pages/ImagesPage";
import NotFoundPage from "../pages/NotFoundPage";
import RandomPage from "../pages/RandomPage";
import SearchPage from "../pages/SearchPage";
import SingleImagePage from "../pages/SingleImagePage";
import {
  HOME_PAGE,
  IMAGES_PAGE,
  NOT_FOUND_PAGE,
  RANDOM_PAGE,
  SEARCH_PAGE,
  SINGLE_IMAGE_PAGE,
} from "./consts";

export const routes = [
  {
    path: HOME_PAGE,
    element: HomePage,
  },
  {
    path: SINGLE_IMAGE_PAGE,
    element: SingleImagePage,
  },
  {
    path: IMAGES_PAGE,
    element: ImagesPage,
  },
  {
    path: SEARCH_PAGE,
    element: SearchPage,
  },
  {
    path: RANDOM_PAGE,
    element: RandomPage,
  },
  {
    path: NOT_FOUND_PAGE,
    element: NotFoundPage,
  },
];
