export default function SignUpPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Sign Up for your new account</h1>

      <input
        type="text"
        placeholder="Full Name"
        className="mb-3 w-full rounded border border-gray-300 p-3"
      />
      <input
        type="email"
        placeholder="Email"
        className="mb-3 w-full rounded border border-gray-300 p-3"
      />
      <input
        type="password"
        placeholder="Password"
        className="mb-3 w-full rounded border border-gray-300 p-3"
      />
      <button className="w-full rounder bg-purple-700 p-3 font-bold text-white hover:bg-purple-800">
        Sign Up
      </button>
    </div>
  );
}
