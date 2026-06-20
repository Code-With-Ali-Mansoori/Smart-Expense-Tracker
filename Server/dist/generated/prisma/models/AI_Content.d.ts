import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model AI_Content
 *
 */
export type AI_ContentModel = runtime.Types.Result.DefaultSelection<Prisma.$AI_ContentPayload>;
export type AggregateAI_Content = {
    _count: AI_ContentCountAggregateOutputType | null;
    _avg: AI_ContentAvgAggregateOutputType | null;
    _sum: AI_ContentSumAggregateOutputType | null;
    _min: AI_ContentMinAggregateOutputType | null;
    _max: AI_ContentMaxAggregateOutputType | null;
};
export type AI_ContentAvgAggregateOutputType = {
    id: number | null;
    noteId: number | null;
};
export type AI_ContentSumAggregateOutputType = {
    id: number | null;
    noteId: number | null;
};
export type AI_ContentMinAggregateOutputType = {
    id: number | null;
    summary_content: string | null;
    Notes_tags: string | null;
    noteId: number | null;
};
export type AI_ContentMaxAggregateOutputType = {
    id: number | null;
    summary_content: string | null;
    Notes_tags: string | null;
    noteId: number | null;
};
export type AI_ContentCountAggregateOutputType = {
    id: number;
    summary_content: number;
    Notes_tags: number;
    noteId: number;
    _all: number;
};
export type AI_ContentAvgAggregateInputType = {
    id?: true;
    noteId?: true;
};
export type AI_ContentSumAggregateInputType = {
    id?: true;
    noteId?: true;
};
export type AI_ContentMinAggregateInputType = {
    id?: true;
    summary_content?: true;
    Notes_tags?: true;
    noteId?: true;
};
export type AI_ContentMaxAggregateInputType = {
    id?: true;
    summary_content?: true;
    Notes_tags?: true;
    noteId?: true;
};
export type AI_ContentCountAggregateInputType = {
    id?: true;
    summary_content?: true;
    Notes_tags?: true;
    noteId?: true;
    _all?: true;
};
export type AI_ContentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AI_Content to aggregate.
     */
    where?: Prisma.AI_ContentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AI_Contents to fetch.
     */
    orderBy?: Prisma.AI_ContentOrderByWithRelationInput | Prisma.AI_ContentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AI_ContentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AI_Contents from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AI_Contents.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned AI_Contents
    **/
    _count?: true | AI_ContentCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: AI_ContentAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: AI_ContentSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AI_ContentMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AI_ContentMaxAggregateInputType;
};
export type GetAI_ContentAggregateType<T extends AI_ContentAggregateArgs> = {
    [P in keyof T & keyof AggregateAI_Content]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAI_Content[P]> : Prisma.GetScalarType<T[P], AggregateAI_Content[P]>;
};
export type AI_ContentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AI_ContentWhereInput;
    orderBy?: Prisma.AI_ContentOrderByWithAggregationInput | Prisma.AI_ContentOrderByWithAggregationInput[];
    by: Prisma.AI_ContentScalarFieldEnum[] | Prisma.AI_ContentScalarFieldEnum;
    having?: Prisma.AI_ContentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AI_ContentCountAggregateInputType | true;
    _avg?: AI_ContentAvgAggregateInputType;
    _sum?: AI_ContentSumAggregateInputType;
    _min?: AI_ContentMinAggregateInputType;
    _max?: AI_ContentMaxAggregateInputType;
};
export type AI_ContentGroupByOutputType = {
    id: number;
    summary_content: string;
    Notes_tags: string;
    noteId: number;
    _count: AI_ContentCountAggregateOutputType | null;
    _avg: AI_ContentAvgAggregateOutputType | null;
    _sum: AI_ContentSumAggregateOutputType | null;
    _min: AI_ContentMinAggregateOutputType | null;
    _max: AI_ContentMaxAggregateOutputType | null;
};
export type GetAI_ContentGroupByPayload<T extends AI_ContentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AI_ContentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AI_ContentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AI_ContentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AI_ContentGroupByOutputType[P]>;
}>>;
export type AI_ContentWhereInput = {
    AND?: Prisma.AI_ContentWhereInput | Prisma.AI_ContentWhereInput[];
    OR?: Prisma.AI_ContentWhereInput[];
    NOT?: Prisma.AI_ContentWhereInput | Prisma.AI_ContentWhereInput[];
    id?: Prisma.IntFilter<"AI_Content"> | number;
    summary_content?: Prisma.StringFilter<"AI_Content"> | string;
    Notes_tags?: Prisma.StringFilter<"AI_Content"> | string;
    noteId?: Prisma.IntFilter<"AI_Content"> | number;
    notes?: Prisma.XOR<Prisma.NotesScalarRelationFilter, Prisma.NotesWhereInput>;
};
export type AI_ContentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    summary_content?: Prisma.SortOrder;
    Notes_tags?: Prisma.SortOrder;
    noteId?: Prisma.SortOrder;
    notes?: Prisma.NotesOrderByWithRelationInput;
};
export type AI_ContentWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    noteId?: number;
    AND?: Prisma.AI_ContentWhereInput | Prisma.AI_ContentWhereInput[];
    OR?: Prisma.AI_ContentWhereInput[];
    NOT?: Prisma.AI_ContentWhereInput | Prisma.AI_ContentWhereInput[];
    summary_content?: Prisma.StringFilter<"AI_Content"> | string;
    Notes_tags?: Prisma.StringFilter<"AI_Content"> | string;
    notes?: Prisma.XOR<Prisma.NotesScalarRelationFilter, Prisma.NotesWhereInput>;
}, "id" | "noteId">;
export type AI_ContentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    summary_content?: Prisma.SortOrder;
    Notes_tags?: Prisma.SortOrder;
    noteId?: Prisma.SortOrder;
    _count?: Prisma.AI_ContentCountOrderByAggregateInput;
    _avg?: Prisma.AI_ContentAvgOrderByAggregateInput;
    _max?: Prisma.AI_ContentMaxOrderByAggregateInput;
    _min?: Prisma.AI_ContentMinOrderByAggregateInput;
    _sum?: Prisma.AI_ContentSumOrderByAggregateInput;
};
export type AI_ContentScalarWhereWithAggregatesInput = {
    AND?: Prisma.AI_ContentScalarWhereWithAggregatesInput | Prisma.AI_ContentScalarWhereWithAggregatesInput[];
    OR?: Prisma.AI_ContentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AI_ContentScalarWhereWithAggregatesInput | Prisma.AI_ContentScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"AI_Content"> | number;
    summary_content?: Prisma.StringWithAggregatesFilter<"AI_Content"> | string;
    Notes_tags?: Prisma.StringWithAggregatesFilter<"AI_Content"> | string;
    noteId?: Prisma.IntWithAggregatesFilter<"AI_Content"> | number;
};
export type AI_ContentCreateInput = {
    summary_content: string;
    Notes_tags: string;
    notes: Prisma.NotesCreateNestedOneWithoutAi_ContentInput;
};
export type AI_ContentUncheckedCreateInput = {
    id?: number;
    summary_content: string;
    Notes_tags: string;
    noteId: number;
};
export type AI_ContentUpdateInput = {
    summary_content?: Prisma.StringFieldUpdateOperationsInput | string;
    Notes_tags?: Prisma.StringFieldUpdateOperationsInput | string;
    notes?: Prisma.NotesUpdateOneRequiredWithoutAi_ContentNestedInput;
};
export type AI_ContentUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    summary_content?: Prisma.StringFieldUpdateOperationsInput | string;
    Notes_tags?: Prisma.StringFieldUpdateOperationsInput | string;
    noteId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type AI_ContentCreateManyInput = {
    id?: number;
    summary_content: string;
    Notes_tags: string;
    noteId: number;
};
export type AI_ContentUpdateManyMutationInput = {
    summary_content?: Prisma.StringFieldUpdateOperationsInput | string;
    Notes_tags?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AI_ContentUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    summary_content?: Prisma.StringFieldUpdateOperationsInput | string;
    Notes_tags?: Prisma.StringFieldUpdateOperationsInput | string;
    noteId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type AI_ContentNullableScalarRelationFilter = {
    is?: Prisma.AI_ContentWhereInput | null;
    isNot?: Prisma.AI_ContentWhereInput | null;
};
export type AI_ContentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    summary_content?: Prisma.SortOrder;
    Notes_tags?: Prisma.SortOrder;
    noteId?: Prisma.SortOrder;
};
export type AI_ContentAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    noteId?: Prisma.SortOrder;
};
export type AI_ContentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    summary_content?: Prisma.SortOrder;
    Notes_tags?: Prisma.SortOrder;
    noteId?: Prisma.SortOrder;
};
export type AI_ContentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    summary_content?: Prisma.SortOrder;
    Notes_tags?: Prisma.SortOrder;
    noteId?: Prisma.SortOrder;
};
export type AI_ContentSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    noteId?: Prisma.SortOrder;
};
export type AI_ContentCreateNestedOneWithoutNotesInput = {
    create?: Prisma.XOR<Prisma.AI_ContentCreateWithoutNotesInput, Prisma.AI_ContentUncheckedCreateWithoutNotesInput>;
    connectOrCreate?: Prisma.AI_ContentCreateOrConnectWithoutNotesInput;
    connect?: Prisma.AI_ContentWhereUniqueInput;
};
export type AI_ContentUncheckedCreateNestedOneWithoutNotesInput = {
    create?: Prisma.XOR<Prisma.AI_ContentCreateWithoutNotesInput, Prisma.AI_ContentUncheckedCreateWithoutNotesInput>;
    connectOrCreate?: Prisma.AI_ContentCreateOrConnectWithoutNotesInput;
    connect?: Prisma.AI_ContentWhereUniqueInput;
};
export type AI_ContentUpdateOneWithoutNotesNestedInput = {
    create?: Prisma.XOR<Prisma.AI_ContentCreateWithoutNotesInput, Prisma.AI_ContentUncheckedCreateWithoutNotesInput>;
    connectOrCreate?: Prisma.AI_ContentCreateOrConnectWithoutNotesInput;
    upsert?: Prisma.AI_ContentUpsertWithoutNotesInput;
    disconnect?: Prisma.AI_ContentWhereInput | boolean;
    delete?: Prisma.AI_ContentWhereInput | boolean;
    connect?: Prisma.AI_ContentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AI_ContentUpdateToOneWithWhereWithoutNotesInput, Prisma.AI_ContentUpdateWithoutNotesInput>, Prisma.AI_ContentUncheckedUpdateWithoutNotesInput>;
};
export type AI_ContentUncheckedUpdateOneWithoutNotesNestedInput = {
    create?: Prisma.XOR<Prisma.AI_ContentCreateWithoutNotesInput, Prisma.AI_ContentUncheckedCreateWithoutNotesInput>;
    connectOrCreate?: Prisma.AI_ContentCreateOrConnectWithoutNotesInput;
    upsert?: Prisma.AI_ContentUpsertWithoutNotesInput;
    disconnect?: Prisma.AI_ContentWhereInput | boolean;
    delete?: Prisma.AI_ContentWhereInput | boolean;
    connect?: Prisma.AI_ContentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AI_ContentUpdateToOneWithWhereWithoutNotesInput, Prisma.AI_ContentUpdateWithoutNotesInput>, Prisma.AI_ContentUncheckedUpdateWithoutNotesInput>;
};
export type AI_ContentCreateWithoutNotesInput = {
    summary_content: string;
    Notes_tags: string;
};
export type AI_ContentUncheckedCreateWithoutNotesInput = {
    id?: number;
    summary_content: string;
    Notes_tags: string;
};
export type AI_ContentCreateOrConnectWithoutNotesInput = {
    where: Prisma.AI_ContentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AI_ContentCreateWithoutNotesInput, Prisma.AI_ContentUncheckedCreateWithoutNotesInput>;
};
export type AI_ContentUpsertWithoutNotesInput = {
    update: Prisma.XOR<Prisma.AI_ContentUpdateWithoutNotesInput, Prisma.AI_ContentUncheckedUpdateWithoutNotesInput>;
    create: Prisma.XOR<Prisma.AI_ContentCreateWithoutNotesInput, Prisma.AI_ContentUncheckedCreateWithoutNotesInput>;
    where?: Prisma.AI_ContentWhereInput;
};
export type AI_ContentUpdateToOneWithWhereWithoutNotesInput = {
    where?: Prisma.AI_ContentWhereInput;
    data: Prisma.XOR<Prisma.AI_ContentUpdateWithoutNotesInput, Prisma.AI_ContentUncheckedUpdateWithoutNotesInput>;
};
export type AI_ContentUpdateWithoutNotesInput = {
    summary_content?: Prisma.StringFieldUpdateOperationsInput | string;
    Notes_tags?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AI_ContentUncheckedUpdateWithoutNotesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    summary_content?: Prisma.StringFieldUpdateOperationsInput | string;
    Notes_tags?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AI_ContentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    summary_content?: boolean;
    Notes_tags?: boolean;
    noteId?: boolean;
    notes?: boolean | Prisma.NotesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["aI_Content"]>;
export type AI_ContentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    summary_content?: boolean;
    Notes_tags?: boolean;
    noteId?: boolean;
    notes?: boolean | Prisma.NotesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["aI_Content"]>;
export type AI_ContentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    summary_content?: boolean;
    Notes_tags?: boolean;
    noteId?: boolean;
    notes?: boolean | Prisma.NotesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["aI_Content"]>;
export type AI_ContentSelectScalar = {
    id?: boolean;
    summary_content?: boolean;
    Notes_tags?: boolean;
    noteId?: boolean;
};
export type AI_ContentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "summary_content" | "Notes_tags" | "noteId", ExtArgs["result"]["aI_Content"]>;
export type AI_ContentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    notes?: boolean | Prisma.NotesDefaultArgs<ExtArgs>;
};
export type AI_ContentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    notes?: boolean | Prisma.NotesDefaultArgs<ExtArgs>;
};
export type AI_ContentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    notes?: boolean | Prisma.NotesDefaultArgs<ExtArgs>;
};
export type $AI_ContentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AI_Content";
    objects: {
        notes: Prisma.$NotesPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        summary_content: string;
        Notes_tags: string;
        noteId: number;
    }, ExtArgs["result"]["aI_Content"]>;
    composites: {};
};
export type AI_ContentGetPayload<S extends boolean | null | undefined | AI_ContentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AI_ContentPayload, S>;
export type AI_ContentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AI_ContentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AI_ContentCountAggregateInputType | true;
};
export interface AI_ContentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AI_Content'];
        meta: {
            name: 'AI_Content';
        };
    };
    /**
     * Find zero or one AI_Content that matches the filter.
     * @param {AI_ContentFindUniqueArgs} args - Arguments to find a AI_Content
     * @example
     * // Get one AI_Content
     * const aI_Content = await prisma.aI_Content.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AI_ContentFindUniqueArgs>(args: Prisma.SelectSubset<T, AI_ContentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AI_ContentClient<runtime.Types.Result.GetResult<Prisma.$AI_ContentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one AI_Content that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AI_ContentFindUniqueOrThrowArgs} args - Arguments to find a AI_Content
     * @example
     * // Get one AI_Content
     * const aI_Content = await prisma.aI_Content.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AI_ContentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AI_ContentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AI_ContentClient<runtime.Types.Result.GetResult<Prisma.$AI_ContentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AI_Content that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AI_ContentFindFirstArgs} args - Arguments to find a AI_Content
     * @example
     * // Get one AI_Content
     * const aI_Content = await prisma.aI_Content.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AI_ContentFindFirstArgs>(args?: Prisma.SelectSubset<T, AI_ContentFindFirstArgs<ExtArgs>>): Prisma.Prisma__AI_ContentClient<runtime.Types.Result.GetResult<Prisma.$AI_ContentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first AI_Content that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AI_ContentFindFirstOrThrowArgs} args - Arguments to find a AI_Content
     * @example
     * // Get one AI_Content
     * const aI_Content = await prisma.aI_Content.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AI_ContentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AI_ContentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AI_ContentClient<runtime.Types.Result.GetResult<Prisma.$AI_ContentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more AI_Contents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AI_ContentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AI_Contents
     * const aI_Contents = await prisma.aI_Content.findMany()
     *
     * // Get first 10 AI_Contents
     * const aI_Contents = await prisma.aI_Content.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const aI_ContentWithIdOnly = await prisma.aI_Content.findMany({ select: { id: true } })
     *
     */
    findMany<T extends AI_ContentFindManyArgs>(args?: Prisma.SelectSubset<T, AI_ContentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AI_ContentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a AI_Content.
     * @param {AI_ContentCreateArgs} args - Arguments to create a AI_Content.
     * @example
     * // Create one AI_Content
     * const AI_Content = await prisma.aI_Content.create({
     *   data: {
     *     // ... data to create a AI_Content
     *   }
     * })
     *
     */
    create<T extends AI_ContentCreateArgs>(args: Prisma.SelectSubset<T, AI_ContentCreateArgs<ExtArgs>>): Prisma.Prisma__AI_ContentClient<runtime.Types.Result.GetResult<Prisma.$AI_ContentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many AI_Contents.
     * @param {AI_ContentCreateManyArgs} args - Arguments to create many AI_Contents.
     * @example
     * // Create many AI_Contents
     * const aI_Content = await prisma.aI_Content.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AI_ContentCreateManyArgs>(args?: Prisma.SelectSubset<T, AI_ContentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many AI_Contents and returns the data saved in the database.
     * @param {AI_ContentCreateManyAndReturnArgs} args - Arguments to create many AI_Contents.
     * @example
     * // Create many AI_Contents
     * const aI_Content = await prisma.aI_Content.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many AI_Contents and only return the `id`
     * const aI_ContentWithIdOnly = await prisma.aI_Content.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends AI_ContentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AI_ContentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AI_ContentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a AI_Content.
     * @param {AI_ContentDeleteArgs} args - Arguments to delete one AI_Content.
     * @example
     * // Delete one AI_Content
     * const AI_Content = await prisma.aI_Content.delete({
     *   where: {
     *     // ... filter to delete one AI_Content
     *   }
     * })
     *
     */
    delete<T extends AI_ContentDeleteArgs>(args: Prisma.SelectSubset<T, AI_ContentDeleteArgs<ExtArgs>>): Prisma.Prisma__AI_ContentClient<runtime.Types.Result.GetResult<Prisma.$AI_ContentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one AI_Content.
     * @param {AI_ContentUpdateArgs} args - Arguments to update one AI_Content.
     * @example
     * // Update one AI_Content
     * const aI_Content = await prisma.aI_Content.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AI_ContentUpdateArgs>(args: Prisma.SelectSubset<T, AI_ContentUpdateArgs<ExtArgs>>): Prisma.Prisma__AI_ContentClient<runtime.Types.Result.GetResult<Prisma.$AI_ContentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more AI_Contents.
     * @param {AI_ContentDeleteManyArgs} args - Arguments to filter AI_Contents to delete.
     * @example
     * // Delete a few AI_Contents
     * const { count } = await prisma.aI_Content.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AI_ContentDeleteManyArgs>(args?: Prisma.SelectSubset<T, AI_ContentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more AI_Contents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AI_ContentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AI_Contents
     * const aI_Content = await prisma.aI_Content.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AI_ContentUpdateManyArgs>(args: Prisma.SelectSubset<T, AI_ContentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more AI_Contents and returns the data updated in the database.
     * @param {AI_ContentUpdateManyAndReturnArgs} args - Arguments to update many AI_Contents.
     * @example
     * // Update many AI_Contents
     * const aI_Content = await prisma.aI_Content.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more AI_Contents and only return the `id`
     * const aI_ContentWithIdOnly = await prisma.aI_Content.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends AI_ContentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AI_ContentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AI_ContentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one AI_Content.
     * @param {AI_ContentUpsertArgs} args - Arguments to update or create a AI_Content.
     * @example
     * // Update or create a AI_Content
     * const aI_Content = await prisma.aI_Content.upsert({
     *   create: {
     *     // ... data to create a AI_Content
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AI_Content we want to update
     *   }
     * })
     */
    upsert<T extends AI_ContentUpsertArgs>(args: Prisma.SelectSubset<T, AI_ContentUpsertArgs<ExtArgs>>): Prisma.Prisma__AI_ContentClient<runtime.Types.Result.GetResult<Prisma.$AI_ContentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of AI_Contents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AI_ContentCountArgs} args - Arguments to filter AI_Contents to count.
     * @example
     * // Count the number of AI_Contents
     * const count = await prisma.aI_Content.count({
     *   where: {
     *     // ... the filter for the AI_Contents we want to count
     *   }
     * })
    **/
    count<T extends AI_ContentCountArgs>(args?: Prisma.Subset<T, AI_ContentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AI_ContentCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a AI_Content.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AI_ContentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AI_ContentAggregateArgs>(args: Prisma.Subset<T, AI_ContentAggregateArgs>): Prisma.PrismaPromise<GetAI_ContentAggregateType<T>>;
    /**
     * Group by AI_Content.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AI_ContentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends AI_ContentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AI_ContentGroupByArgs['orderBy'];
    } : {
        orderBy?: AI_ContentGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AI_ContentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAI_ContentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the AI_Content model
     */
    readonly fields: AI_ContentFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for AI_Content.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AI_ContentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    notes<T extends Prisma.NotesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.NotesDefaultArgs<ExtArgs>>): Prisma.Prisma__NotesClient<runtime.Types.Result.GetResult<Prisma.$NotesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the AI_Content model
 */
export interface AI_ContentFieldRefs {
    readonly id: Prisma.FieldRef<"AI_Content", 'Int'>;
    readonly summary_content: Prisma.FieldRef<"AI_Content", 'String'>;
    readonly Notes_tags: Prisma.FieldRef<"AI_Content", 'String'>;
    readonly noteId: Prisma.FieldRef<"AI_Content", 'Int'>;
}
/**
 * AI_Content findUnique
 */
export type AI_ContentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AI_Content
     */
    select?: Prisma.AI_ContentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AI_Content
     */
    omit?: Prisma.AI_ContentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AI_ContentInclude<ExtArgs> | null;
    /**
     * Filter, which AI_Content to fetch.
     */
    where: Prisma.AI_ContentWhereUniqueInput;
};
/**
 * AI_Content findUniqueOrThrow
 */
export type AI_ContentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AI_Content
     */
    select?: Prisma.AI_ContentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AI_Content
     */
    omit?: Prisma.AI_ContentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AI_ContentInclude<ExtArgs> | null;
    /**
     * Filter, which AI_Content to fetch.
     */
    where: Prisma.AI_ContentWhereUniqueInput;
};
/**
 * AI_Content findFirst
 */
export type AI_ContentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AI_Content
     */
    select?: Prisma.AI_ContentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AI_Content
     */
    omit?: Prisma.AI_ContentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AI_ContentInclude<ExtArgs> | null;
    /**
     * Filter, which AI_Content to fetch.
     */
    where?: Prisma.AI_ContentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AI_Contents to fetch.
     */
    orderBy?: Prisma.AI_ContentOrderByWithRelationInput | Prisma.AI_ContentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AI_Contents.
     */
    cursor?: Prisma.AI_ContentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AI_Contents from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AI_Contents.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AI_Contents.
     */
    distinct?: Prisma.AI_ContentScalarFieldEnum | Prisma.AI_ContentScalarFieldEnum[];
};
/**
 * AI_Content findFirstOrThrow
 */
export type AI_ContentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AI_Content
     */
    select?: Prisma.AI_ContentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AI_Content
     */
    omit?: Prisma.AI_ContentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AI_ContentInclude<ExtArgs> | null;
    /**
     * Filter, which AI_Content to fetch.
     */
    where?: Prisma.AI_ContentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AI_Contents to fetch.
     */
    orderBy?: Prisma.AI_ContentOrderByWithRelationInput | Prisma.AI_ContentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for AI_Contents.
     */
    cursor?: Prisma.AI_ContentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AI_Contents from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AI_Contents.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AI_Contents.
     */
    distinct?: Prisma.AI_ContentScalarFieldEnum | Prisma.AI_ContentScalarFieldEnum[];
};
/**
 * AI_Content findMany
 */
export type AI_ContentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AI_Content
     */
    select?: Prisma.AI_ContentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AI_Content
     */
    omit?: Prisma.AI_ContentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AI_ContentInclude<ExtArgs> | null;
    /**
     * Filter, which AI_Contents to fetch.
     */
    where?: Prisma.AI_ContentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of AI_Contents to fetch.
     */
    orderBy?: Prisma.AI_ContentOrderByWithRelationInput | Prisma.AI_ContentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing AI_Contents.
     */
    cursor?: Prisma.AI_ContentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` AI_Contents from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` AI_Contents.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of AI_Contents.
     */
    distinct?: Prisma.AI_ContentScalarFieldEnum | Prisma.AI_ContentScalarFieldEnum[];
};
/**
 * AI_Content create
 */
export type AI_ContentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AI_Content
     */
    select?: Prisma.AI_ContentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AI_Content
     */
    omit?: Prisma.AI_ContentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AI_ContentInclude<ExtArgs> | null;
    /**
     * The data needed to create a AI_Content.
     */
    data: Prisma.XOR<Prisma.AI_ContentCreateInput, Prisma.AI_ContentUncheckedCreateInput>;
};
/**
 * AI_Content createMany
 */
export type AI_ContentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many AI_Contents.
     */
    data: Prisma.AI_ContentCreateManyInput | Prisma.AI_ContentCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * AI_Content createManyAndReturn
 */
export type AI_ContentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AI_Content
     */
    select?: Prisma.AI_ContentSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the AI_Content
     */
    omit?: Prisma.AI_ContentOmit<ExtArgs> | null;
    /**
     * The data used to create many AI_Contents.
     */
    data: Prisma.AI_ContentCreateManyInput | Prisma.AI_ContentCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AI_ContentIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * AI_Content update
 */
export type AI_ContentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AI_Content
     */
    select?: Prisma.AI_ContentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AI_Content
     */
    omit?: Prisma.AI_ContentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AI_ContentInclude<ExtArgs> | null;
    /**
     * The data needed to update a AI_Content.
     */
    data: Prisma.XOR<Prisma.AI_ContentUpdateInput, Prisma.AI_ContentUncheckedUpdateInput>;
    /**
     * Choose, which AI_Content to update.
     */
    where: Prisma.AI_ContentWhereUniqueInput;
};
/**
 * AI_Content updateMany
 */
export type AI_ContentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update AI_Contents.
     */
    data: Prisma.XOR<Prisma.AI_ContentUpdateManyMutationInput, Prisma.AI_ContentUncheckedUpdateManyInput>;
    /**
     * Filter which AI_Contents to update
     */
    where?: Prisma.AI_ContentWhereInput;
    /**
     * Limit how many AI_Contents to update.
     */
    limit?: number;
};
/**
 * AI_Content updateManyAndReturn
 */
export type AI_ContentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AI_Content
     */
    select?: Prisma.AI_ContentSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the AI_Content
     */
    omit?: Prisma.AI_ContentOmit<ExtArgs> | null;
    /**
     * The data used to update AI_Contents.
     */
    data: Prisma.XOR<Prisma.AI_ContentUpdateManyMutationInput, Prisma.AI_ContentUncheckedUpdateManyInput>;
    /**
     * Filter which AI_Contents to update
     */
    where?: Prisma.AI_ContentWhereInput;
    /**
     * Limit how many AI_Contents to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AI_ContentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * AI_Content upsert
 */
export type AI_ContentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AI_Content
     */
    select?: Prisma.AI_ContentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AI_Content
     */
    omit?: Prisma.AI_ContentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AI_ContentInclude<ExtArgs> | null;
    /**
     * The filter to search for the AI_Content to update in case it exists.
     */
    where: Prisma.AI_ContentWhereUniqueInput;
    /**
     * In case the AI_Content found by the `where` argument doesn't exist, create a new AI_Content with this data.
     */
    create: Prisma.XOR<Prisma.AI_ContentCreateInput, Prisma.AI_ContentUncheckedCreateInput>;
    /**
     * In case the AI_Content was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AI_ContentUpdateInput, Prisma.AI_ContentUncheckedUpdateInput>;
};
/**
 * AI_Content delete
 */
export type AI_ContentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AI_Content
     */
    select?: Prisma.AI_ContentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AI_Content
     */
    omit?: Prisma.AI_ContentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AI_ContentInclude<ExtArgs> | null;
    /**
     * Filter which AI_Content to delete.
     */
    where: Prisma.AI_ContentWhereUniqueInput;
};
/**
 * AI_Content deleteMany
 */
export type AI_ContentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which AI_Contents to delete
     */
    where?: Prisma.AI_ContentWhereInput;
    /**
     * Limit how many AI_Contents to delete.
     */
    limit?: number;
};
/**
 * AI_Content without action
 */
export type AI_ContentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AI_Content
     */
    select?: Prisma.AI_ContentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the AI_Content
     */
    omit?: Prisma.AI_ContentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AI_ContentInclude<ExtArgs> | null;
};
//# sourceMappingURL=AI_Content.d.ts.map