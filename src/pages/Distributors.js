import React, { useEffect, useState } from "react";
import api from "../api/axios";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";

const Catalog = () => {
  const navigate = useNavigate();

  const [distributors, setDistributors] = useState([]);

  useEffect(() => {
    api
      .get("/distributors")
      .then((res) => setDistributors(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <Layout>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Distributor Name</th>
              <th>City</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className="text-left">
            {distributors.map((dist) => (
              <tr key={dist.bean_id}>
                <td className="pr-5">{dist.DistName}</td>
                <td className="pr-5">{dist.DistCity}</td>
                <td className="pr-5">
                  <button
                    className="text-orange-900"
                    onClick={() => navigate(`/distributors/add/${dist.DistID}`)}
                  >
                    [Edit]
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <button
              className="text-orange-900"
              onClick={() => navigate("/distributors/add")}
            >
              [Add]
            </button>
          </tfoot>
        </table>
      </div>
    </Layout>
  );
};

export default Catalog;
