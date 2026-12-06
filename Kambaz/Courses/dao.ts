import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function CoursesDao() {
  function findAllCourses() {
    return model.find();
  }
  function findCourseById(courseId) {
    return model.findById(courseId);
  }
  function findCoursesForOwner(ownerId) {
    return model.find({ owner: ownerId });
  }
  function createCourse(course, ownerId) {
    const newCourse = { ...course, _id: uuidv4(), owner: ownerId };
    return model.create(newCourse);
  }
  function deleteCourse(courseId) {
    return model.deleteOne({ _id: courseId });
  }
  function updateCourse(courseId, courseUpdates) {
    return model.updateOne({ _id: courseId }, { $set: courseUpdates });
  }
  return {
    findAllCourses,
    findCourseById,
    findCoursesForOwner,
    createCourse,
    deleteCourse,
    updateCourse,
  };
}