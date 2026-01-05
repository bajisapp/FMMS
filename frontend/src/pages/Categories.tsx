import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { toast } from "react-toastify";
import { BiPencil, BiTrash } from "react-icons/bi";
import { jwtDecode } from "jwt-decode";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState("Active");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const limit = 5;

  /* ================= USER FROM JWT ================= */
  useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) return;

  try {
    const decoded = jwtDecode(token);
    console.log("JWT 👉", decoded);

    setUser({
      email: decoded.sub,
      username: decoded.username
    });

  } catch (err) {
    console.error("Invalid token");
  }
}, []);





  /* ================= FETCH CATEGORIES ================= */
  const fetchCategories = async () => {
    try {
      const res = await api.get("/api/categories");
      setCategories(res.data);
    } catch {
      toast.error("Failed to load categories");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  /* ================= ADD / UPDATE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name) {
      toast.error("Category name required");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", desc);
    formData.append("status", status);
    if (imageFile) formData.append("image", imageFile);

    try {
      if (isEdit) {
        await api.put(`/api/categories/${editId}`, formData);
        toast.success("Category updated");
      } else {
        await api.post("/api/categories", formData);
        toast.success("Category added");
      }

      resetForm();
      fetchCategories();
    } catch {
      toast.error("Server error");
    }
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await api.delete(`/api/categories/${id}`);
      toast.success("Category deleted");
      fetchCategories();
    } catch {
      toast.error("Delete failed");
    }
  };

  /* ================= EDIT ================= */
  const handleEdit = (cat) => {
    setIsEdit(true);
    setEditId(cat.id);
    setName(cat.name);
    setDesc(cat.description);
    setStatus(cat.status);
    setImagePreview(`http://localhost:8081${cat.image}`);
    setImageFile(null);
  };

  /* ================= RESET ================= */
  const resetForm = () => {
    setName("");
    setDesc("");
    setStatus("Active");
    setImageFile(null);
    setImagePreview(null);
    setIsEdit(false);
    setEditId(null);
  };

  /* ================= FILTER + PAGINATION ================= */
  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / limit);
  const paginated = filtered.slice((page - 1) * limit, page * limit);

  /* ================= UI ================= */
  return (
    <div className="row">

      {/* USER CARD */}
      <div className="col-md-12 mb-3">
        <div className="bgcard">
          <h5>
            Welcome, <strong>{user?.email}</strong> 👋
          </h5>
          <p className="text-muted mb-0">{user?.username}</p>
        </div>
      </div>

      {/* CATEGORY CARDS */}
      <h4 className="mb-3">Category</h4>

      <div className="row">
        {categories.length === 0 ? (
          <p className="text-center">No categories found</p>
        ) : (
          categories.map((cat) => (
            <div className="col-md-3 mb-4" key={cat.id}>
              <div className="card h-100 shadow-sm">

                {cat.image && (
                  <img
                    src={`http://localhost:8081${cat.image}`}
                    className="card-img-top"
                    alt={cat.name}
                    style={{ height: "120px", objectFit: "cover" }}
                  />
                )}

                <div className="card-body">
                  <h5 className="card-title">{cat.name}</h5>
                  <p className="text-muted" style={{ fontSize: "14px" }}>
                    {cat.description}
                  </p>
                  <span className={`badge ${cat.status === "Active" ? "bg-success" : "bg-secondary"}`}>
                    {cat.status}
                  </span>
                </div>

                <div className="card-footer d-flex justify-content-between">
                  <small className="text-muted">By {cat.createdBy}</small>
{cat.createdBy === user?.email && (
  <button
    className="btn btn-sm btn-warning"
    onClick={() => handleEdit(cat)}
  >
    <BiPencil />
  </button>
)}
                </div>

              </div>
            </div>
          ))
        )}
      </div>

      {/* FORM */}
      <div className="col-md-4">
        <div className="bgcard">
          <h4>{isEdit ? "Edit Category" : "Add Category"}</h4>

          <form onSubmit={handleSubmit}>
            <input
              className="form-control mb-2"
              placeholder="Category name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="form-control mb-2"
              placeholder="Description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />

            <select
              className="form-control mb-2"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <input
              type="file"
              className="form-control mb-2"
              onChange={(e) => {
                setImageFile(e.target.files[0]);
                setImagePreview(URL.createObjectURL(e.target.files[0]));
              }}
            />

 <div className="image-preview mb-2">
  {imagePreview ? (
    <img src={imagePreview} alt="Preview" />
  ) : (
    <span>No Image</span>
  )}
</div>
            

            <button className="btn btn-dark w-100 mt-3">
              {isEdit ? "Update" : "Add"}
            </button>
          </form>
        </div>
      </div>

      {/* TABLE */}
      <div className="col-md-8">
        <div className="bgcard">
          <h4>Categories</h4>

          <input
            className="form-control mb-2"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
<div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Status</th>
                <th>Image</th>
                <th>Date</th>                
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {paginated.map((cat, i) => (
                <tr key={cat.id}>
                  <td>{i + 1}</td>
                  <td>{cat.name}</td>
                  <td>{cat.status}</td>                  
                  <td>
                    {cat.image && (
                      <img
                        src={`http://localhost:8081${cat.image}`}
                        width="60"
                        height="60"
                        className="imgcategory"
                        style={{ objectFit: "cover" }}
                        alt=""
                      />
                    )}
                  </td>
                 <td>{cat.createdBy}</td>
              <td style={{ whiteSpace: "nowrap" }}>
  {new Date(cat.createdDate).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  })}
</td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <button
                      className="btn btn-sm btn-warning"
                      onClick={() => handleEdit(cat)}
                    >
                      <BiPencil />
                    </button>
                    <button
                      className="btn btn-sm btn-dark ms-2"
                      onClick={() => handleDelete(cat.id)}
                    >
                      <BiTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
</div>
          <div className="d-flex justify-content-end">
            <button
              className="btn btn-secondary btn-sm me-2"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Prev
            </button>
            <button
              className="btn btn-secondary btn-sm"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Categories;
