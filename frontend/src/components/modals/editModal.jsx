import { useState, useEffect } from "react";

export default function EditModal({ isOpen, onClose, title, fields, initialValues = {}, onSave, action, actionFunction }) {
  const [formData, setFormData] = useState(initialValues); 

  useEffect(() => {
    setFormData(initialValues); // Reset when modal opens
  }, [initialValues, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
  onSave(formData);
  await actionFunction(formData);
  onClose();
};


  return (
    <div className="fixed inset-0 z-[999] grid h-screen w-screen place-items-center bg-gray-600 bg-opacity-40 transition-opacity duration-300 backdrop-blur-sm">
      <div className="relative m-4 p-4 w-2/5 min-w-[40%] max-w-[40%] rounded-lg bg-white shadow-sm">
        
        {/* Header */}
        <div className="flex shrink-0 items-center pb-4 text-xl font-medium text-slate-800">
          {title}
        </div>

        {/* Body */}
        <div className="relative border-t border-slate-200 py-4 leading-normal text-slate-600 font-light space-y-4">
          {fields.map((field, idx) => {
            if (field.type === "select") {
              return (
                <div key={idx} className="flex flex-col">
                  <label className="mb-1 text-sm text-slate-700">{field.label}</label>
                  <select
                    name={field.name}
                    value={formData[field.name] || ""}
                    onChange={handleChange}
                    className="border rounded-md px-3 py-2"
                  >
                    {field.options.map((opt, i) => (
                      <option key={i} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              );
            }

            if (field.type === "input") {
              return (
                <div key={idx} className="flex flex-col">
                  <label className="mb-1 text-sm text-slate-700">{field.label}</label>
                  <input
                    type="text"
                    name={field.name}
                    value={formData[field.name] || ""}
                    onChange={handleChange}
                    className="border rounded-md px-3 py-2"
                  />
                </div>
              );
            }

            return (
              <div key={idx} className="flex flex-col">
                <label className="mb-1 text-sm text-slate-700">{field.label}</label>
                <input
                  type={field.type || "text"}
                  name={field.name}
                  value={formData[field.name] || ""}
                  onChange={handleChange}
                  className="border rounded-md px-3 py-2"
                />
              </div>
            );
          })}
        </div>

        {/* Footer / Actions */}
        {/* {actions} */}
        <div className="flex shrink-0 flex-wrap items-center pt-4 justify-end">
          <button
            onClick={onClose}
            className="rounded-md border border-transparent py-2 px-4 text-center text-sm transition-all text-slate-600 hover:bg-slate-100"
            type="button"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="rounded-md bg-green-600 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg ml-2"
            type="button"
          >
            {action}
          </button>
        </div>
      </div>
    </div>
  );
}
