import { FiCamera } from "react-icons/fi";

const AvatarUpload = ({
  preview,
  onChange,
}) => {
  return (
    <div className="flex flex-col items-center">
      <label className="group relative cursor-pointer">

        {preview ? (
          <img
            src={preview}
            alt="Avatar"
            className="h-32 w-32 rounded-full border-4 border-cyan-500 object-cover"
          />
        ) : (
          <div className="flex h-32 w-32 items-center justify-center rounded-full border-2 border-dashed border-cyan-500 bg-slate-900/60 transition group-hover:border-cyan-400">
            <FiCamera
              size={34}
              className="text-cyan-400"
            />
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 transition group-hover:opacity-100">
          <FiCamera
            size={28}
            className="text-white"
          />
        </div>

        <input
          type="file"
          accept="image/*"
          onChange={onChange}
          className="hidden"
        />
      </label>

      <p className="mt-3 text-sm text-slate-400">
        Upload Profile Picture
      </p>
    </div>
  );
};

export default AvatarUpload;