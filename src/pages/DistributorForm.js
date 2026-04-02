import React, { useState, useEffect } from "react";
import api from "../api/axios";
import Layout from "../components/Layout";
import { useNavigate, useParams } from "react-router-dom";

const DistributorForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    dist_name: "",
    dist_city: "",
    dist_state: "",
    dist_country: "",
    dist_phone: "",
    dist_email: "",
  });

  useEffect(() => {
    if (isEdit) {
      const fetchDistributor = async () => {
        try {
          const res = await api.get(`/distributors/${id}`);
          setFormData(res.data);
        } catch (err) {
          alert("Data distributor tidak ditemukan!");
          navigate("/distributors");
        }
      };
      fetchDistributor();
    }
  }, [id, isEdit, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await api.put(`/distributors/${id}`, formData);
        alert("Distributor updated successfully!");
      } else {
        await api.post("/distributors", formData);
        alert("Distributor added successfully!");
      }
      navigate("/distributors");
    } catch (err) {
      alert("Gagal menyimpan data.");
    }
  };

  return (
    <Layout>
      <div className="m-10">
        <form onSubmit={handleSubmit} className="max-w-xl">
          <div className={"flex items-center mb-3"}>
            <label>Distributor Name:</label>
            <input
              className="border mt-4"
              type="text"
              name="DistName"
              value={formData.DistName}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>City:</label>
            <input
              className="border mt-4"
              type="text"
              name="DistCity"
              value={formData.DistCity}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>State/Province:</label>
            <input
              className="border mt-4"
              type="text"
              name="DistState"
              value={formData.DistState}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Country:</label>
            <input
              className="border mt-4"
              type="text"
              name="DistCountry"
              value={formData.DistCountry}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Phone:</label>
            <input
              className="border mt-4"
              type="text"
              name="DistPhone"
              value={formData.DistPhone}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Email:</label>
            <input
              className="border mt-4"
              type="email"
              name="DistEmail"
              value={formData.DistEmail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="pt-4 flex gap-3">
            <button type="submit" className="border">
              {isEdit ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default DistributorForm;
