import React, { useEffect, useState } from "react";
import api from "../api/axios";
import Layout from "../components/Layout";

const Catalog = () => {
  const [beans, setBeans] = useState([]);

  useEffect(() => {
    api
      .get("/beans")
      .then((res) => setBeans(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <Layout>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th>Bean</th>
              <th>Description</th>
              <th>Price/Unit</th>
            </tr>
          </thead>
          <tbody>
            {beans.map((bean) => (
              <tr key={bean.bean_id}>
                <td className="p-5">{bean.BeanName}</td>
                <td className="p-5">{bean.BeanDesc}</td>
                <td className="p-5">${bean.SalePrice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
};

export default Catalog;
