import { prisma } from "../config/prisma_config.js";
export const Create_Notes_Query = async (title, content, userId, AI_contentId) => {
    return await prisma.notes.create({
        data: {
            Title: title,
            Content: content,
            userId: userId,
            ai_Content_id: AI_contentId
        }
    });
};
export const Create_AINotes_Query = async (ai_content, tags) => {
    return await prisma.aI_Content.create({
        data: {
            summary_content: ai_content,
            Notes_tags: tags
        }
    });
};
export const Get_Note_By_Id_Query = async (id) => {
    return await prisma.notes.findUnique({
        where: { id },
        include: {
            ai_content: true
        }
    });
};
export const Delete_Note_By_Id_Query = async (id) => {
    return await prisma.notes.delete({
        where: { id }
    });
};
export const Delete_AI_Content_By_Id_Query = async (id) => {
    return await prisma.aI_Content.delete({
        where: { id }
    });
};
export const Update_Note_Query = async (id, title, content) => {
    return await prisma.notes.update({
        where: { id },
        data: {
            Title: title,
            Content: content
        }
    });
};
export const Update_AI_Content_Query = async (id, summary, tags) => {
    return await prisma.aI_Content.update({
        where: { id },
        data: {
            summary_content: summary,
            Notes_tags: tags
        }
    });
};
//# sourceMappingURL=notes_repo.js.map