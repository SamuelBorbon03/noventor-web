"use client";

import { useEffect, useState } from "react";
import { type NoventorSession } from "@/lib/noventor-auth";
import {
  type PortalUser,
  type NoventorRole,
  type PortalUserStatus,
  userStatusLabel,
  roleLabel,
} from "@/lib/noventor-mock-data";
import {
  loadUsers,
  upsertUser,
  removeUser,
  updateUserRole,
  updateUserStatus,
} from "@/lib/noventor-mock-store";
import { cn } from "@/lib/cn";

interface Props { session: NoventorSession }

/**
 * 3.1 · Usuarios con acceso al Portal Empresarial.
 * Tabla con acciones por fila (editar rol, desactivar, reset password)
 * + botón "Añadir usuario" con formulario modal.
 * Persiste cambios en localStorage.
 */
export function IdentityUsers({ session }: Props) {
  const orgId = session.organization.id;
  const seedUsers = session.organization.portalUsers ?? [];
  const [users, setUsers] = useState<PortalUser[]>(() => seedUsers);
  const [editing, setEditing] = useState<PortalUser | null>(null);
  const [addingOpen, setAddingOpen] = useState(false);

  useEffect(() => {
    setUsers(loadUsers(orgId, seedUsers));
  }, [orgId, seedUsers]);

  const handleRoleChange = (email: string, roles: NoventorRole[]) => {
    setUsers(updateUserRole(orgId, users, email, roles));
  };
  const handleStatusChange = (email: string, status: PortalUserStatus) => {
    setUsers(updateUserStatus(orgId, users, email, status));
  };
  const handleRemove = (email: string) => {
    if (email === session.user.email) return; // no autodestrucción
    setUsers(removeUser(orgId, users, email));
  };
  const handleAdd = (user: PortalUser) => {
    setUsers(upsertUser(orgId, users, user));
    setAddingOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-h3 font-semibold text-ivory leading-tight">Usuarios con acceso al portal</h2>
          <p className="mt-1 text-small text-ivory/60 tracking-normal normal-case">
            {users.length} {users.length === 1 ? "usuario" : "usuarios"} registrados
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAddingOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-gold-gradient text-obsidian text-small font-semibold tracking-wide hover:brightness-105 transition"
        >
          + Añadir usuario
        </button>
      </div>

      <div className="rounded-card border border-border-soft bg-surface-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-small">
            <thead className="border-b border-border-soft bg-obsidian/40">
              <tr>
                <Th>Persona</Th>
                <Th>Rol Noventor</Th>
                <Th>Estado</Th>
                <Th className="text-right">Acciones</Th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <UserRow
                  key={user.email}
                  user={user}
                  isSelf={user.email === session.user.email}
                  onRoleChange={(roles) => handleRoleChange(user.email, roles)}
                  onStatusChange={(s) => handleStatusChange(user.email, s)}
                  onRemove={() => handleRemove(user.email)}
                  onEdit={() => setEditing(user)}
                />
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-12 text-center text-small text-ivory/50 tracking-normal normal-case">
                    No hay usuarios registrados. Añade uno para empezar.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {(addingOpen || editing) && (
        <UserFormModal
          initial={editing ?? undefined}
          existingEmails={users.map((u) => u.email)}
          onCancel={() => { setAddingOpen(false); setEditing(null); }}
          onSubmit={(u) => {
            handleAdd(u);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}

function Th({ children, className, ...rest }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th {...rest} className={cn("px-5 py-3 text-left text-caption uppercase tracking-[0.16em] text-ivory/55 font-semibold whitespace-nowrap", className)}>
      {children}
    </th>
  );
}

function UserRow({ user, isSelf, onRoleChange, onStatusChange, onRemove, onEdit }: {
  user: PortalUser;
  isSelf: boolean;
  onRoleChange: (roles: NoventorRole[]) => void;
  onStatusChange: (s: PortalUserStatus) => void;
  onRemove: () => void;
  onEdit: () => void;
}) {
  const statusColor = user.status === "active"
    ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/30"
    : user.status === "pending"
    ? "text-amber-300 bg-amber-500/10 border-amber-500/30"
    : "text-red-300 bg-red-500/10 border-red-500/30";

  return (
    <tr className="border-b border-border-soft last:border-b-0">
      <td className="px-5 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-full bg-obsidian border border-gold/30 flex items-center justify-center text-gold text-caption font-semibold shrink-0">
            {user.initials}
          </div>
          <div className="min-w-0">
            <p className="text-small text-ivory font-medium leading-tight truncate tracking-normal normal-case">
              {user.name} {isSelf && <span className="text-caption text-gold ml-1">· tú</span>}
            </p>
            <p className="text-caption text-ivory/55 leading-tight truncate tracking-normal normal-case">{user.email}</p>
          </div>
        </div>
      </td>
      <td className="px-5 py-3 text-ivory/80 tracking-normal normal-case whitespace-nowrap">{roleLabel(user.roles)}</td>
      <td className="px-5 py-3">
        <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded-pill border text-caption font-semibold tracking-normal normal-case", statusColor)}>
          {userStatusLabel(user.status)}
        </span>
      </td>
      <td className="px-5 py-3">
        <div className="flex items-center gap-2 justify-end flex-wrap">
          <button
            type="button"
            onClick={onEdit}
            className="text-caption font-semibold text-gold hover:text-gold-soft transition-colors tracking-normal normal-case"
          >
            Editar
          </button>
          {user.status !== "deactivated" ? (
            <button
              type="button"
              onClick={() => onStatusChange("deactivated")}
              disabled={isSelf}
              title={isSelf ? "No puedes desactivarte a ti mismo" : undefined}
              className="text-caption font-medium text-ivory/60 hover:text-ivory disabled:opacity-40 disabled:cursor-not-allowed tracking-normal normal-case"
            >
              Desactivar
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onStatusChange("active")}
              className="text-caption font-medium text-ivory/60 hover:text-ivory tracking-normal normal-case"
            >
              Reactivar
            </button>
          )}
          <button
            type="button"
            onClick={onRemove}
            disabled={isSelf}
            title={isSelf ? "No puedes eliminarte a ti mismo" : undefined}
            className="text-caption font-medium text-red-400/80 hover:text-red-300 disabled:opacity-40 disabled:cursor-not-allowed tracking-normal normal-case"
          >
            Eliminar
          </button>
          {/* noop — onRoleChange vive en el modal Editar */}
          <span className="hidden" onClick={() => onRoleChange(user.roles)} />
        </div>
      </td>
    </tr>
  );
}

function UserFormModal({ initial, existingEmails, onCancel, onSubmit }: {
  initial?: PortalUser;
  existingEmails: string[];
  onCancel: () => void;
  onSubmit: (user: PortalUser) => void;
}) {
  const isEdit = !!initial;
  const [name, setName] = useState(initial?.name ?? "");
  const [email, setEmail] = useState(initial?.email ?? "");
  const [roles, setRoles] = useState<NoventorRole[]>(initial?.roles ?? ["user"]);
  const [error, setError] = useState<string | null>(null);

  const toggleRole = (r: NoventorRole) => {
    if (r === "user") {
      setRoles(roles.includes("user") ? [] : ["user"]);
      return;
    }
    const withoutUser = roles.filter((x) => x !== "user");
    setRoles(withoutUser.includes(r) ? withoutUser.filter((x) => x !== r) : [...withoutUser, r]);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedName || !trimmedEmail) { setError("Completa nombre y email."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) { setError("Email inválido."); return; }
    if (!isEdit && existingEmails.includes(trimmedEmail)) { setError("Ya existe un usuario con este email."); return; }
    if (roles.length === 0) { setError("Asigna al menos un rol."); return; }

    const parts = trimmedName.split(/\s+/);
    const initials = parts.length === 1
      ? parts[0].slice(0, 2).toUpperCase()
      : (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();

    onSubmit({
      email: trimmedEmail,
      name: trimmedName,
      initials,
      roles,
      status: isEdit ? (initial?.status ?? "active") : "pending",
      licensedTools: initial?.licensedTools ?? ["aulentra"],
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEdit ? "Editar usuario" : "Añadir usuario"}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/70 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-[480px] rounded-card bg-surface-elevated border border-gold/20 overflow-hidden shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-[2px] bg-gold-gradient" />
        <div className="p-6">
          <h3 className="text-h3 font-semibold text-ivory mb-1">
            {isEdit ? "Editar usuario" : "Añadir usuario"}
          </h3>
          <p className="text-small text-ivory/60 tracking-normal normal-case mb-5">
            {isEdit
              ? "Ajusta el rol y datos del usuario."
              : "El usuario recibirá una invitación por email para activar su acceso."}
          </p>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label htmlFor="u-name" className="block text-caption uppercase tracking-[0.16em] text-ivory/60 mb-1.5">Nombre completo</label>
              <input
                id="u-name"
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); setError(null); }}
                placeholder="Nombre y apellidos"
                className="block w-full px-3 py-2.5 rounded-[6px] bg-obsidian/60 border border-border-strong/60 text-ivory placeholder:text-ivory/30 text-small focus:outline-none focus:ring-1 focus:ring-gold/60 focus:border-gold/50 tracking-normal normal-case"
              />
            </div>
            <div>
              <label htmlFor="u-email" className="block text-caption uppercase tracking-[0.16em] text-ivory/60 mb-1.5">Correo corporativo</label>
              <input
                id="u-email"
                type="email"
                value={email}
                disabled={isEdit}
                onChange={(e) => { setEmail(e.target.value); setError(null); }}
                placeholder="nombre@empresa.com"
                className={cn(
                  "block w-full px-3 py-2.5 rounded-[6px] bg-obsidian/60 border border-border-strong/60 text-ivory placeholder:text-ivory/30 text-small focus:outline-none focus:ring-1 focus:ring-gold/60 focus:border-gold/50 tracking-normal normal-case",
                  isEdit && "opacity-70 cursor-not-allowed"
                )}
              />
            </div>
            <div>
              <p className="block text-caption uppercase tracking-[0.16em] text-ivory/60 mb-2">Rol en Noventor</p>
              <div className="space-y-2">
                <RoleToggle label="Administrador de organización" checked={roles.includes("admin_org")} onChange={() => toggleRole("admin_org")} />
                <RoleToggle label="Administrador financiero" checked={roles.includes("admin_finance")} onChange={() => toggleRole("admin_finance")} />
                <RoleToggle label="Usuario estándar (solo lectura)" checked={roles.includes("user") && !roles.includes("admin_org") && !roles.includes("admin_finance")} onChange={() => toggleRole("user")} />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-[6px] bg-red-500/10 border border-red-500/30">
                <p className="text-small text-red-300 tracking-normal normal-case">{error}</p>
              </div>
            )}

            <div className="flex items-center gap-3 justify-end pt-2">
              <button type="button" onClick={onCancel} className="px-4 py-2 text-small text-ivory/70 hover:text-ivory tracking-normal normal-case">
                Cancelar
              </button>
              <button type="submit" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-gold-gradient text-obsidian text-small font-semibold tracking-wide hover:brightness-105 transition">
                {isEdit ? "Guardar cambios" : "Enviar invitación"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function RoleToggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-3 px-3 py-2 rounded-[6px] border border-border-strong/40 bg-obsidian/40 cursor-pointer hover:border-gold/30 transition-colors">
      <input type="checkbox" checked={checked} onChange={onChange} className="accent-gold w-4 h-4" />
      <span className="text-small text-ivory tracking-normal normal-case">{label}</span>
    </label>
  );
}
