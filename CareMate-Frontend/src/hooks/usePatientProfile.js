import { useState, useEffect } from "react";
import {
  getPatientProfile,
  updatePatientProfile,
  changePatientPassword,
  uploadPatientDocument,
} from "@/api/patient.api";
import { extractErrorMessage } from "@/utils/apiResponseParser";
import toast from "react-hot-toast";

export default function usePatientProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = async () => {
    try {
      setLoading(true);
      const r = await getPatientProfile();
      setProfile(r.data?.data);
    } catch (e) {
      setError(extractErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  const update = async (d) => {
    try {
      await updatePatientProfile(d);
      toast.success("Profile updated");
      fetch();
    } catch (e) {
      toast.error(extractErrorMessage(e));
      throw e;
    }
  };
  const changePassword = async (d) => {
    try {
      await changePatientPassword(d);
      toast.success("Password changed");
    } catch (e) {
      toast.error(extractErrorMessage(e));
      throw e;
    }
  };
  const uploadDoc = async (fd) => {
    try {
      await uploadPatientDocument(fd);
      toast.success("Document uploaded");
      fetch();
    } catch (e) {
      toast.error(extractErrorMessage(e));
      throw e;
    }
  };

  return {
    profile,
    loading,
    error,
    update,
    changePassword,
    uploadDoc,
    refetch: fetch,
  };
}
