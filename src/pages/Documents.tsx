import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Upload, 
  Search, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Loader2,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Document {
  id: string;
  name: string;
  status: "indexed" | "processing" | "error";
  uploadedAt: Date;
  size: string;
}

const mockDocuments: Document[] = [
  {
    id: "1",
    name: "Manual do Colaborador 2024.pdf",
    status: "indexed",
    uploadedAt: new Date("2024-01-15"),
    size: "2.4 MB",
  },
  {
    id: "2",
    name: "Política de Benefícios.docx",
    status: "indexed",
    uploadedAt: new Date("2024-01-10"),
    size: "1.2 MB",
  },
  {
    id: "3",
    name: "Guia de Onboarding.pdf",
    status: "processing",
    uploadedAt: new Date("2024-01-20"),
    size: "3.1 MB",
  },
  {
    id: "4",
    name: "Código de Conduta.pdf",
    status: "indexed",
    uploadedAt: new Date("2024-01-05"),
    size: "890 KB",
  },
];

export default function Documents() {
  const [documents, setDocuments] = useState<Document[]>(mockDocuments);
  const [searchQuery, setSearchQuery] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    
    // Simulate upload
    setTimeout(() => {
      const newDoc: Document = {
        id: Date.now().toString(),
        name: files[0].name,
        status: "processing",
        uploadedAt: new Date(),
        size: `${(files[0].size / 1024 / 1024).toFixed(1)} MB`,
      };
      
      setDocuments((prev) => [newDoc, ...prev]);
      setIsUploading(false);
      toast.success(`Documento "${files[0].name}" enviado com sucesso!`);

      // Simulate processing completion
      setTimeout(() => {
        setDocuments((prev) =>
          prev.map((doc) =>
            doc.id === newDoc.id ? { ...doc, status: "indexed" as const } : doc
          )
        );
        toast.success(`Documento "${files[0].name}" indexado!`);
      }, 3000);
    }, 1500);
  };

  const handleReindex = () => {
    toast.success("Reindexação iniciada! Isso pode levar alguns minutos.");
  };

  const handleDelete = (id: string, name: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
    toast.success(`Documento "${name}" removido com sucesso!`);
  };

  const filteredDocuments = documents.filter((doc) =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const statusConfig = {
    indexed: {
      icon: CheckCircle2,
      label: "Indexado",
      variant: "default" as const,
      color: "text-success",
    },
    processing: {
      icon: Loader2,
      label: "Processando",
      variant: "secondary" as const,
      color: "text-warning",
    },
    error: {
      icon: AlertCircle,
      label: "Erro",
      variant: "destructive" as const,
      color: "text-destructive",
    },
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestão de Documentos</h1>
          <p className="text-muted-foreground mt-1">
            Upload e gerenciamento da base de conhecimento RAG
          </p>
        </div>
        <Button onClick={handleReindex} variant="outline" className="gap-2">
          <RefreshCw className="w-4 h-4" />
          Reindexar Base
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total de Documentos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{documents.length}</div>
          </CardContent>
        </Card>
        
        <Card className="border-border shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Indexados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              {documents.filter((d) => d.status === "indexed").length}
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-border shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Em Processamento
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">
              {documents.filter((d) => d.status === "processing").length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upload & Search */}
      <Card className="border-border shadow-md">
        <CardHeader>
          <CardTitle>Upload de Documentos</CardTitle>
          <CardDescription>
            Suporta PDF, DOCX e TXT para indexação na base RAG
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <label
                htmlFor="file-upload"
                className={cn(
                  "flex items-center justify-center gap-2 px-4 py-8 border-2 border-dashed rounded-lg cursor-pointer transition-smooth",
                  isUploading
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary hover:bg-primary/5"
                )}
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    <span className="text-sm font-medium text-primary">
                      Enviando...
                    </span>
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm font-medium text-muted-foreground">
                      Clique para fazer upload ou arraste arquivos aqui
                    </span>
                  </>
                )}
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleFileUpload}
                  disabled={isUploading}
                />
              </label>
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar documentos..."
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Documents List */}
      <Card className="border-border shadow-md">
        <CardHeader>
          <CardTitle>Documentos Indexados</CardTitle>
          <CardDescription>
            {filteredDocuments.length} documento(s) encontrado(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredDocuments.map((doc) => {
              const config = statusConfig[doc.status];
              const StatusIcon = config.icon;

              return (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/50 transition-smooth animate-fade-in"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground truncate">
                        {doc.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {doc.size} • Enviado em{" "}
                        {doc.uploadedAt.toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={config.variant} className="gap-1">
                      <StatusIcon className={cn("w-3 h-3", config.color)} />
                      {config.label}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(doc.id, doc.name)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
