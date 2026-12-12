import { Hash, List, MessageCircle, MessageSquare, Sparkles } from "lucide-react"
import React from "react"
import { AnalysisType } from "../../../types"

export const formatFileSize = (bytes?: number) => {
    if (!bytes) return "N/A"
    if (bytes < 1024) return bytes + " bytes"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
}

export const analysisTypes: {
    value: AnalysisType;
    label: string;
    description: string;
    icon: React.ComponentType<any>;
}[] = [
    {
        value: "summary",
        label: "Summary",
        description: "Generate comprehensive document summary",
        icon: Sparkles
    },
    {
        value: "qna",
        label: "Q&A",
        description: "Generate questions and answers from document",
        icon: MessageCircle
    },
    {
        value: "sentiment",
        label: "Sentiment",
        description: "Analyze tone and emotional sentiment",
        icon: MessageSquare
    },
    {
        value: "entities",
        label: "Entities",
        description: "Extract names, places, organizations",
        icon: Hash
    },
    {
        value: "extract",
        label: "Extract",
        description: "Extract structured information",
        icon: List
    }
]