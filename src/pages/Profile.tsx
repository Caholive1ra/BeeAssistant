import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const { user, updateEmail, isAuthenticated, updateProfileImage } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState(user?.email ?? "");
  const [emailPassword, setEmailPassword] = useState("");
  const [phone, setPhone] = useState(user?.phone_number ?? "");
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [isSavingPhone, setIsSavingPhone] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(user?.profile_image_url ?? null);

  useEffect(() => {
    setEmail(user?.email ?? "");
  }, [user?.email]);

  useEffect(() => {
    setPhone(user?.phone_number ?? "");
  }, [user?.phone_number]);

  useEffect(() => {
    setPhotoPreview(user?.profile_image_url ?? null);
  }, [user?.profile_image_url]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user) return;
    setIsSaving(true);
    try {
      await updateEmail(email, emailPassword);
      toast({
        title: "Email atualizado",
        description: "Suas alteracoes foram salvas com sucesso.",
      });
      setEmailPassword("");
    } catch (error: any) {
      toast({
        title: "Erro ao atualizar",
        description: error.message ?? "Nao foi possivel alterar o email.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handlePhoneSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setIsSavingPhone(true);
    setTimeout(() => {
      toast({
        title: "Telefone salvo localmente",
        description: "Esse campo sera integrado ao backend em breve.",
      });
      setIsSavingPhone(false);
    }, 500);
  };

  const handlePasswordSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (passwords.next !== passwords.confirm) {
      toast({
        title: "As senhas nao conferem",
        description: "A confirmacao precisa ser igual a nova senha.",
        variant: "destructive",
      });
      return;
    }
    setIsSavingPassword(true);
    setTimeout(() => {
      toast({
        title: "Fluxo em desenvolvimento",
        description: "A troca de senha sera conectada ao banco nos proximos passos.",
      });
      setPasswords({ current: "", next: "", confirm: "" });
      setIsSavingPassword(false);
    }, 600);
  };

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      setPhotoPreview(null);
      updateProfileImage(null);
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : null;
      if (result) {
        setPhotoPreview(result);
        updateProfileImage(result);
        toast({
          title: "Pre-visualizacao atualizada",
          description: `Arquivo selecionado: ${file.name}`,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="p-6 space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Perfil</h1>
        <p className="text-muted-foreground mt-1">Gerencie email, telefone, senha e a foto do usuario.</p>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Atualizar email</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Novo email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="current-password">Senha atual</Label>
            <Input
              id="current-password"
              type="password"
              value={emailPassword}
              onChange={(event) => setEmailPassword(event.target.value)}
              required
            />
          </div>
          <Button type="submit" disabled={isSaving || !isAuthenticated}>
            {!isAuthenticated ? "Faca login para atualizar" : isSaving ? "Salvando..." : "Salvar alteracoes"}
          </Button>
        </form>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Telefone</h2>
          <form className="space-y-4" onSubmit={handlePhoneSubmit}>
            <div className="space-y-2">
              <Label htmlFor="phone">Numero de telefone</Label>
              <Input
                id="phone"
                placeholder="(11) 99999-9999"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </div>
            <Button type="submit" variant="outline" disabled={isSavingPhone}>
              {isSavingPhone ? "Salvando..." : "Salvar telefone (preview)"}
            </Button>
          </form>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Trocar senha</h2>
          <form className="space-y-4" onSubmit={handlePasswordSubmit}>
            <div className="space-y-2">
              <Label htmlFor="password-current">Senha atual</Label>
              <Input
                id="password-current"
                type="password"
                value={passwords.current}
                onChange={(event) => setPasswords((prev) => ({ ...prev, current: event.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password-new">Nova senha</Label>
              <Input
                id="password-new"
                type="password"
                value={passwords.next}
                onChange={(event) => setPasswords((prev) => ({ ...prev, next: event.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password-confirm">Confirmar nova senha</Label>
              <Input
                id="password-confirm"
                type="password"
                value={passwords.confirm}
                onChange={(event) => setPasswords((prev) => ({ ...prev, confirm: event.target.value }))}
                required
              />
            </div>
            <Button type="submit" disabled={isSavingPassword}>
              {isSavingPassword ? "Validando..." : "Salvar nova senha (preview)"}
            </Button>
          </form>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Foto de perfil</h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center overflow-hidden">
              {photoPreview ? (
                <img src={photoPreview} alt="Pre-visualizacao do avatar" className="object-cover w-full h-full" />
              ) : (
                <span className="text-muted-foreground text-sm">Preview</span>
              )}
            </div>
            <div className="flex-1">
              <Label htmlFor="profile-photo" className="block text-sm mb-2">
                Selecionar imagem
              </Label>
              <Input id="profile-photo" type="file" accept="image/*" onChange={handlePhotoChange} />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Essa imagem e apenas uma previa no front-end. O upload sera persistido quando a API estiver pronta.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
