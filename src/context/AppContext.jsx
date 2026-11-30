import React, { createContext, useContext, useEffect, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../config/firebase";
import { INITIAL_COURSES } from "../data/coursesData";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [payments, setPayments] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [siteNotice, setSiteNotice] = useState(
    "All registered student accounts unlock Beginner modules immediately. Intermediate tracks require ₦5,000 GTBank verification."
  );
  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    async function bootstrapDatabase() {
      try {
        const adminsSnap = await getDocs(collection(db, "admins"));
        const hasMaster = adminsSnap.docs.some(
          (d) => d.data().email?.toLowerCase() === "masterjames@mastershub.learn"
        );
        if (!hasMaster) {
          await setDoc(doc(db, "admins", "master-admin-001"), {
            name: "Master James",
            email: "masterjames@mastershub.learn",
            password: "Demaster12#",
            role: "Super Admin",
            status: "Active",
            createdAt: new Date().toISOString().split("T")[0],
          });
        }

        const coursesSnap = await getDocs(collection(db, "courses"));
        if (coursesSnap.empty) {
          for (const course of INITIAL_COURSES) {
            await setDoc(doc(db, "courses", course.id), course);
          }
        }
        setDbReady(true);
      } catch (err) {
        console.error("Firestore bootstrap warning (check firebaseConfig):", err);
        setDbReady(true);
      }
    }
    bootstrapDatabase();
  }, []);

  useEffect(() => {
    const unsubUsers = onSnapshot(collection(db, "users"), (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setUsers(list);
      setCurrentUser((prev) => {
        if (!prev || prev.role !== "student") return prev;
        const fresh = list.find((u) => u.id === prev.id);
        return fresh ? { ...fresh, role: "student" } : null;
      });
    });

    const unsubAdmins = onSnapshot(collection(db, "admins"), (snap) => {
      setAdmins(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    const unsubCourses = onSnapshot(collection(db, "courses"), (snap) => {
      if (!snap.empty) {
        setCourses(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      }
    });

    const unsubPayments = onSnapshot(collection(db, "payments"), (snap) => {
      setPayments(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    const unsubLogs = onSnapshot(collection(db, "auditLogs"), (snap) => {
      setAuditLogs(
        snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.timestamp || "").localeCompare(a.timestamp || ""))
      );
    });

    return () => {
      unsubUsers();
      unsubAdmins();
      unsubCourses();
      unsubPayments();
      unsubLogs();
    };
  }, []);

  const logAction = async (actor, action, target) => {
    try {
      await addDoc(collection(db, "auditLogs"), {
        actor,
        action,
        target,
        timestamp: new Date().toLocaleString(),
        createdAt: serverTimestamp(),
      });
    } catch (e) {
      console.error("Audit log error:", e);
    }
  };

  const registerStudent = async ({ name, email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const existing = users.find((u) => u.email?.toLowerCase() === cleanEmail);
    if (existing) throw new Error("An account with this email already exists.");

    const studentId = `MH-${Math.floor(100000 + Math.random() * 900000)}`;
    const newUser = {
      studentId,
      name: name.trim(),
      email: cleanEmail,
      password,
      status: "Active",
      beginnerAccess: true,
      unlockedCourses: [],
      joinedAt: new Date().toISOString().split("T")[0],
    };

    const ref = await addDoc(collection(db, "users"), newUser);
    const created = { id: ref.id, ...newUser, role: "student" };
    setCurrentUser(created);
    await logAction(cleanEmail, "Student Registered (Beginner Active)", studentId);
    return created;
  };

  const loginStudent = async ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const q = query(collection(db, "users"), where("email", "==", cleanEmail));
    const snap = await getDocs(q);
    if (snap.empty) throw new Error("No student account found with that email.");

    const docSnap = snap.docs[0];
    const data = docSnap.data();
    if (data.password !== password) throw new Error("Invalid password.");
    if (data.status === "Disabled") throw new Error("This account has been suspended by an administrator.");

    const logged = { id: docSnap.id, ...data, role: "student" };
    setCurrentUser(logged);
    return logged;
  };

  const loginAdmin = async ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const q = query(collection(db, "admins"), where("email", "==", cleanEmail));
    const snap = await getDocs(q);
    if (snap.empty) throw new Error("Invalid administrator credentials.");

    const docSnap = snap.docs[0];
    const data = docSnap.data();
    if (data.password !== password) throw new Error("Invalid administrator credentials.");
    if (data.status === "Disabled") throw new Error("This administrator account is disabled.");

    const adminUser = { id: docSnap.id, ...data, role: "admin" };
    setCurrentUser(adminUser);
    await logAction(cleanEmail, "Admin Console Sign-In", data.role || "Admin");
    return adminUser;
  };

  const logout = () => setCurrentUser(null);

  const toggleUserStatus = async (user) => {
    const nextStatus = user.status === "Active" ? "Disabled" : "Active";
    await updateDoc(doc(db, "users", user.id), { status: nextStatus });
    await logAction(currentUser?.email || "Admin", `Set User ${nextStatus}`, user.email);
  };

  const toggleUserCourseUnlock = async (user, courseId) => {
    const current = user.unlockedCourses || [];
    const exists = current.includes(courseId);
    const updated = exists ? current.filter((c) => c !== courseId) : [...current, courseId];
    await updateDoc(doc(db, "users", user.id), { unlockedCourses: updated });
    await logAction(
      currentUser?.email || "Admin",
      exists ? `Locked Intermediate (${courseId})` : `Unlocked Intermediate (${courseId})`,
      user.email
    );
  };

  const deleteUserAccount = async (user) => {
    await deleteDoc(doc(db, "users", user.id));
    await logAction(currentUser?.email || "Admin", "Deleted User Account", user.email);
  };

  const submitPaymentProof = async ({ courseId, courseTitle, reference, senderName }) => {
    if (!currentUser || currentUser.role !== "student") return;
    await addDoc(collection(db, "payments"), {
      userId: currentUser.id,
      studentEmail: currentUser.email,
      studentName: currentUser.name,
      courseId,
      courseTitle,
      amount: "₦5,000",
      bank: "GTBANK PLC (0742530811)",
      senderName,
      reference,
      status: "Pending",
      submittedAt: new Date().toLocaleString(),
    });
    await logAction(currentUser.email, "Submitted ₦5,000 Payment Proof", courseTitle);
  };

  const resolvePayment = async (payment, decision) => {
    await updateDoc(doc(db, "payments", payment.id), { status: decision });
    if (decision === "Approved") {
      const targetUser = users.find((u) => u.id === payment.userId);
      if (targetUser) {
        const updated = Array.from(new Set([...(targetUser.unlockedCourses || []), payment.courseId]));
        await updateDoc(doc(db, "users", targetUser.id), { unlockedCourses: updated });
      }
    }
    await logAction(currentUser?.email || "Admin", `Payment ${decision}`, `${payment.studentEmail} (${payment.courseTitle})`);
  };

  const saveCourse = async (updatedCourse) => {
    await setDoc(doc(db, "courses", updatedCourse.id), updatedCourse);
    await logAction(currentUser?.email || "Admin", "Updated Course Curriculum", updatedCourse.title);
  };

  const addNewCourse = async (courseObj) => {
    await setDoc(doc(db, "courses", courseObj.id), courseObj);
    await logAction(currentUser?.email || "Admin", "Created New Course", courseObj.title);
  };

  const addAdminUser = async ({ name, email, password, adminRole }) => {
    const cleanEmail = email.trim().toLowerCase();
    await addDoc(collection(db, "admins"), {
      name: name.trim(),
      email: cleanEmail,
      password,
      role: adminRole,
      status: "Active",
      createdAt: new Date().toISOString().split("T")[0],
    });
    await logAction(currentUser?.email || "Admin", `Added ${adminRole}`, cleanEmail);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        admins,
        courses,
        payments,
        auditLogs,
        siteNotice,
        setSiteNotice,
        dbReady,
        registerStudent,
        loginStudent,
        loginAdmin,
        logout,
        toggleUserStatus,
        toggleUserCourseUnlock,
        deleteUserAccount,
        submitPaymentProof,
        resolvePayment,
        saveCourse,
        addNewCourse,
        addAdminUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);