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
//# sourceMappingURL=notes_repo.js.map