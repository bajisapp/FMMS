import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { toast } from "react-toastify";
import { BiPlus, BiPencil, BiTrash } from "react-icons/bi";
import { jwtDecode } from "jwt-decode";

function MenuItems() {
  const [items, setItems] = useState<any[]>([]);

  const [itemName, setItemName] = useState("");
  const [price, setPrice] = useState("");

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 6;
  const [categoryId, setCategoryId] = useState<number | "">("");
  const [categories, setCategories] = useState([]);
  const [user, setUser] = useState(null);
  /* ================= FETCH ITEMS ================= */

  const [filterCategory, setFilterCategory] = useState<number | "">(""); // FILTER

  const [sortBy, setSortBy] = useState("name");

  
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

  const fetchItems = async () => {
    const res = await api.get("/api/items");
    setItems(res.data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  /* ================= ADD / UPDATE ================= */

  const submitItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || !price) {
      toast.error("Item name and price required");
      return;
    }
    const formData = new FormData();
    formData.append("itemName", itemName);
    formData.append("price", price);
   formData.append("categoryId", categoryId.toString());

    if (imageFile) formData.append("image", imageFile);

    try {
      if (isEdit && editId) {
        await api.put(`/api/items/${editId}`, formData);
        toast.success("Item updated");
      } else {
        await api.post("/api/items", formData);
        toast.success("Item added");
      }

      resetForm();
      fetchItems();
    } catch {
      toast.error("Operation failed");
    }
  };

  /* ================= EDIT ================= */

  const editItem = (item: any) => {
    setIsEdit(true);
    setEditId(item.id);
    setItemName(item.itemName);
    setPrice(item.price);
     setCategoryId(item.categoryId); // ✅ IMPORTANT
    setImagePreview(item.image ? `http://localhost:8081${item.image}` : null);
  };

  /* ================= DELETE ================= */

  const deleteItem = async (id: number) => {
    if (!window.confirm("Delete item?")) return;
    await api.delete(`/api/items/${id}`);
    toast.success("Item deleted");
    fetchItems();
  };

  const resetForm = () => {
    setItemName("");
    setPrice("");
    setImageFile(null);
    setImagePreview(null);
    setIsEdit(false);
    setEditId(null);
  };

  /* ================= FILTER + PAGINATION ================= */

/* ================= FILTER + SORT + PAGINATION ================= */

const filteredItems = items.filter((item) => {
  const matchesSearch = item.itemName
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    filterCategory === "" || item.categoryId === filterCategory;

  return matchesSearch && matchesCategory;
});

const sortedItems = [...filteredItems].sort((a, b) => {
  if (sortBy === "price") return a.price - b.price;

  if (sortBy === "date") {
    return (
      new Date(b.createdDate).getTime() -
      new Date(a.createdDate).getTime()
    );
  }

  return a.itemName.localeCompare(b.itemName);
});

const totalPages = Math.ceil(sortedItems.length / limit);

const paginated = sortedItems.slice(
  (page - 1) * limit,
  page * limit
);








  /* ================= UI ================= */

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


const categoryMap = categories.reduce((acc: any, cat: any) => {
  acc[cat.id] = cat.name;
  return acc;
}, {});

  return (
    <div className="row">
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
        <div className="row">
    <h5 className="mt-4">Menu Preview</h5>

<div className="row">
  {paginated.map((item) => (
    <div className="col-md-4 mb-3" key={item.id}>
      <div className="card shadow-sm p-2">

        <div className="d-flex align-items-center">

          {/* IMAGE - LEFT */}
          <div style={{ width: "120px", height: "100px" }}>
            <img
              src={
                item.image
                  ? `http://localhost:8081${item.image}`
                  : "/placeholder-food.png"
              }
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "8px"
              }}
            />
          </div>

          {/* DETAILS - RIGHT */}
          <div className="ms-3 flex-grow-1">
            <h6 className="mb-1">{item.itemName}</h6>

            <div className="text-muted" style={{ fontSize: "14px" }}>
              {categoryMap[item.categoryId] || "Uncategorized"}
            </div>

            <div className="fw-bold mt-1">
              ₹ {item.price}
            </div>
          </div>

        </div>
      </div>
    </div>
  ))}
</div>


      </div>
     </div>
      {/* FORM */}
      <div className="col-md-3">
        <div className="bgcard">
          <h5>{isEdit ? "Edit Item" : "Add Item"}</h5>

          <form onSubmit={submitItem}>
            <input
              className="form-control mb-2"
              placeholder="Item name"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
            />

            <input
              type="number"
              className="form-control mb-2"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />

            <input
              type="file"
              className="form-control mb-2"
              onChange={(e: any) => {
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

            <select
  className="form-control mb-2"
  value={categoryId}
  onChange={(e) => setCategoryId(Number(e.target.value))}
  required
>
  <option value="">Select Category</option>

  {categories.map((cat: any) => (
    <option key={cat.id} value={cat.id}>
      {cat.name}
    </option>
  ))}
</select>

            <button className="btn btn-dark w-100">
              <BiPlus /> {isEdit ? "Update" : "Add"}
            </button>
          </form>
        </div>
      </div>

      {/* TABLE */}
      <div className="col-md-9">
        <div className="bgcard">
          <h5>Menu List</h5>
           <div className="row mb-3">
  <div className="col-md-4">
    <input
      className="form-control"
      placeholder="Search item..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>

  <div className="col-md-4">
   <select
  className="form-control"
  value={filterCategory}
  onChange={(e) => {
    setFilterCategory(
      e.target.value === "" ? "" : Number(e.target.value)
    );
    setPage(1); // ✅ RESET PAGE (important)
  }}
>
  <option value="">All Categories</option>
  {categories.map((cat: any) => (
    <option key={cat.id} value={cat.id}>
      {cat.name}
    </option>
  ))}
</select>
  </div>

  <div className="col-md-4">
    <select
      className="form-control"
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
    >
      <option value="name">Sort by Name</option>
      <option value="price">Sort by Price</option>
      <option value="date">Sort by Date</option>
    </select>
  </div>
</div>
<div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                 <th>Category</th> 
                <th>Date</th>
                <th>Price</th>
                <th>Image</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {paginated.map((item, i) => (
                <tr key={item.id}>
                  <td>{i + 1}</td>
                  <td>{item.itemName}</td>
                   <td>
    {categoryMap[item.categoryId] || "-"}
  </td>

                  <td style={{ whiteSpace: "nowrap" }}>
                    {item.createdDate
                      ? new Date(item.createdDate).toLocaleString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                          hour12: true
                        })
                      : "-"}
                  </td>

                  <td>{item.price}</td>

                  <td>
                    {item.image && (
                      <img
                        src={`http://localhost:8081${item.image}`}
                        width="50"
                      />
                    )}
                  </td>

                  <td style={{ whiteSpace: "nowrap" }}>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => editItem(item)}
                    >
                      <BiPencil />
                    </button>

                    <button
                      className="btn btn-sm btn-dark"
                      onClick={() => deleteItem(item.id)}
                    >
                      <BiTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
</div>
          <div className="d-flex justify-content-center mt-3">
  <button
    className="btn btn-sm btn-secondary me-2"
    disabled={page === 1}
    onClick={() => setPage(page - 1)}
  >
    Prev
  </button>

  <span className="align-self-center">
    Page {page} of {totalPages}
  </span>

  <button
    className="btn btn-sm btn-secondary ms-2"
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

export default MenuItems;
